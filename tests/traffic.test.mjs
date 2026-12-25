import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

test("traffic counts browsers, repeat visits and views without granting access to raw rows", async () => {
  const db = new PGlite();
  const owner = "11111111-1111-4111-8111-111111111111";
  const member = "22222222-2222-4222-8222-222222222222";
  try {
    await db.exec(`create role anon;create role authenticated;create schema auth;
  grant usage on schema auth to anon, authenticated; create table auth.users(id uuid primary key);
  create function auth.uid() returns uuid language sql stable as $$select current_setting('request.jwt.claim.sub',true)::uuid$$;
  insert into auth.users values('${owner}'),('${member}');`);
    await db.exec(
      await readFile("supabase/migrations/202612240004_traffic.sql", "utf8"),
    );
    await db.exec(`alter table auth.users add created_at timestamptz default now()-interval '2 days',
      add deleted_at timestamptz, add email_confirmed_at timestamptz default now(), add is_anonymous boolean default false;`);
    await db.exec(await readFile("supabase/migrations/202612250001_attribution.sql","utf8"));
    await db.exec(await readFile("supabase/migrations/202612250002_hero.sql","utf8"));
    await db.exec(await readFile("supabase/migrations/202612250003_recall.sql","utf8"));
    await db.exec(await readFile("supabase/migrations/202612250005_retention.sql","utf8"));
    await db.exec(`insert into public.traffic_admins values ('${owner}');
    insert into public.traffic_views values ((now() at time zone 'UTC')::date-30,gen_random_uuid(),gen_random_uuid(),'progress',true,1);
    set role anon`);
    const read = async (days = 7) =>
      (await db.query("select public.traffic_report($1) as stats", [days]))
        .rows[0].stats;
    const view = (page, browser, visit, mobile) =>
      db.query("select public.record_view($1,$2,$3,$4)", [
        browser,
        visit,
        page,
        mobile,
      ]);
    await assert.rejects(read(), /permission denied/);
    await assert.rejects(
      db.query("select * from public.traffic_views"),
      /permission denied/,
    );
    await assert.rejects(
      view("search?secret", owner, member, false),
      /Unknown page/,
    );
    const step=name=>db.query("select public.record_recall($1,$2)",[owner,name]);
    await assert.rejects(step("private"));
    await assert.rejects(db.query("select * from public.recall_funnel"),/permission denied/);
    for(const s of ["home","independent","import","completed","independent","home"])await step(s);
    const event=(visit,action)=>db.query("select public.record_hero($1,$2)",[visit,action]);
    await assert.rejects(event(owner,"private"),/check constraint/);
    await assert.rejects(db.query("select * from public.hero_activity"),/permission denied/);
    await event(owner,"shown");
    await event(member,"shown");
    await event(owner,"round");
    await event(owner,"round");
    await view("dashboard", owner, owner, true);
    await view("dashboard", owner, owner, true);
    await view("review", owner, member, true);
    await view("review", member, member, false);
    await db.exec(
      `reset role;set role authenticated;select set_config('request.jwt.claim.sub','${member}',false)`,
    );
    await assert.rejects(read(), /Admin access required/);
    await assert.rejects(
      db.query(`insert into public.traffic_admins values ('${member}')`),
      /permission denied/,
    );
    await db.exec(
      `select set_config('request.jwt.claim.sub','${owner}',false)`,
    );
    await assert.rejects(read(100), /Invalid period/);
    const data = await read();
    assert.deepEqual(data.recall,{home:1,imports:1,completed:1,solved:1,eligible:0,returned:0});
    assert.equal(data.heroVisits,2);
    assert.deepEqual(data.heroActions,[{action:"round",clicks:2,visits:1}]);
    assert.equal(data.visitors, 2);
    assert.equal(data.visits, 3);
    assert.equal(data.views, 4);
    assert.equal(data.mobileViews, 3);
    assert.equal(data.returning, 1);
    assert.equal(data.daily.length, 7);
    assert.equal(data.daily[6].views, 4);
    assert.equal(data.pages.length, 2);
    assert.ok(!JSON.stringify(data).includes(owner));
    await db.exec("reset role");
    await db.exec(`set role anon;select public.record_landing('${owner}','${owner}','dashboard',true,'youtube'); reset role;
      update auth.users set created_at=clock_timestamp() where id='${member}';set role authenticated;`);
    const assign=()=>db.query("select public.attribute_signup($1,$2)",[owner,owner]);
    await assign();
    await db.exec(`select set_config('request.jwt.claim.sub','${member}',false)`);
    await assign(); await assign();
    await assert.rejects(db.query("select * from public.signup_sources"),/permission denied/);
    await db.exec(`select set_config('request.jwt.claim.sub','${owner}',false)`);
    await db.exec(`reset role;
    update public.recall_funnel set home=home-8, imported=imported-8, completed=completed-8, solved=solved-8;
    set role authenticated;`);
    assert.equal((await read(30)).recall.eligible,1);
    assert.equal((await read(30)).recall.returned,0);
    await db.exec(`reset role;
    update public.traffic_views set day=day-1 where page='review' and browser_id='${owner}';
    set role authenticated;`);
    assert.equal((await read(30)).recall.returned,1);
    const channels=(await read()).sources;
    assert.deepEqual(channels.find(c=>c.source==="youtube"),{source:"youtube",browsers:1,visits:1,signups:1});
    assert.equal(channels.find(c=>c.source==="unknown").signups,1);
    await db.exec("reset role; set role anon");
    const sync=async score=>(await db.query("select public.sync_daily(jsonb_build_object(floor(extract(epoch from now())/86400)::integer,$1::integer),auth.uid()) scores",[score])).rows[0].scores;
    await assert.rejects(sync(1),/permission denied/);
    await db.query("select public.practice_event($1,'independent')",[member]);
    await db.exec("reset role;update practice_counts set day=current_date-9;set role anon");
    await db.query("select public.practice_event($1,'review')",[member]);
    await db.exec("reset role;update practice_counts set day=current_date-4 where kind='review';set role authenticated;set request.jwt.claim.sub='"+owner+"'");
    assert.deepEqual((await read(30)).practice,{attempts:1,passes:1,eligible:1,returned:1});
    assert.deepEqual(Object.values(await sync(5)),[5]);
    assert.deepEqual(Object.values(await sync(2)),[5]);
    await db.exec("set request.jwt.claim.sub='"+member+"'");
    assert.deepEqual(Object.values(await sync(1)),[1]);
    await db.exec("reset role");
    assert.equal(
      (await db.query("select * from public.traffic_views")).rows.length,
      3,
    );
  } finally {
    await db.close();
  }
});

test("traffic collection respects browser choices and filters repeated screen renders", async () => {
  const { build } = await import("esbuild");
  const { runInNewContext } = await import("node:vm");
  const { outputFiles } = await build({
    entryPoints: ["src/traffic.js"],
    bundle: true,
    write: false,
    format: "iife",
    globalName: "tracker",
    define: {
      __SUPABASE_URL__: '"https://traffic-test.invalid"',
      __SUPABASE_KEY__: '"fixture"',
    },
  });
  const storage = new Map(),
    events = [],
    checkbox = {};
  let now = 0;
  const browser = {
    localStorage: {
      getItem: (k) => storage.get(k),
      setItem: (k, v) => storage.set(k, v),
      removeItem: (k) => storage.delete(k),
    },
    document: { querySelector: () => checkbox },
    location: { pathname: "/", search: "?utm_source=youtube&q=private" },
    navigator: {},
    innerWidth: 380,
    URL,
    crypto,
    Date: class extends Date { static now(){return now;} },
    fetch: async (_, options) => events.push(JSON.parse(options.body)),
  };
  runInNewContext(outputFiles[0].text, browser);
  const track = browser.tracker.trackPage;
  track("dashboard");
  track("dashboard");
  track("review");
  assert.equal(events[0].p_source,"youtube");
  assert.equal(events.length, 2);
  assert.equal(events[0].p_visit, events[1].p_visit);
  assert.equal(events[0].p_mobile, true);
  assert.ok(!JSON.stringify(events).includes("private"));
  now += 1800000;
  track("quiz");
  assert.notEqual(events[2].p_visit, events[0].p_visit);
  assert.equal(events[2].p_browser, events[0].p_browser);
  now += 30 * 86400000;
  track("dashboard");
  assert.notEqual(events[3].p_browser, events[0].p_browser);
  await browser.tracker.trackRecall("independent");
  assert.deepEqual(events.pop(),{p_browser:events[3].p_browser,p_step:"independent"});
  browser.navigator.globalPrivacyControl = true;
  await browser.tracker.trackRecall("import");
  browser.navigator.globalPrivacyControl = false;
  browser.tracker.trackHero("shown");
  browser.tracker.trackHero("shown");
  browser.tracker.trackHero("import");
  assert.deepEqual(events.slice(4).map(e=>e.p_action),["shown","import"]);
  browser.navigator.globalPrivacyControl = true;
  browser.tracker.trackHero("demo");
  track("settings");
  browser.navigator.globalPrivacyControl = false;
  checkbox.checked = true;
  checkbox.onchange();
  track("review");
  browser.tracker.trackHero("round");
  assert.equal(events.length, 6);
  assert.equal(storage.has("recallcode.traffic.v1"), false);
});
