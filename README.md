# RecallCode

SDE interview practice with a personalized daily plan, timed coding rounds, guided solutions and spaced recall.

## Interview preparation

Use the moon or sun in the header to switch between dark and light mode, including during timed rounds. RecallCode follows the device theme until you choose a mode. The choice stays in this browser. To follow the device again, open **Data & backup → Appearance → Theme → Use device setting**.

- Choose **Build my plan** to set a target role, experience level, interview date and daily coding budget. Due reviews come first. With a company selected, the next available slot goes to a new coding step on that track. Choose role priority in Edit plan to skip this reservation. The dashboard considers weak topics and related patterns and launches mock interviews automatically 4–10 days before the interview, including scheduled retries. The last three days and interview day use regular review rounds. The daily budget counts elapsed seconds from saved rounds, capped at each timer limit. Completed rounds are counted separately. A quick finish leaves the remaining time available. Flashcard practice is optional and separate.
- Choose **Interviews** for a blind problem by difficulty and time limit, or try a five-minute round on the homepage. The timer continues while away. This tab stores the draft and deadline in session storage, scoped to the current account. Opening a hint rules out an independent rating. Finish, compare with the reference and save your assessment. Save an expired round as a timeout to schedule a retry.
- Missed, assisted and timed-out problems return the next calendar day. Successive sample-verified solves on different days schedule checks after 3, 7, 14 and 30 days. The planner may bring a review forward just before an interview.
- **Progress** gives verified solve credit for a hint-free timed round when the current program passes both original examples, has no known hidden failure and the learner saves that result. Run grades the two examples in the browser. Submit also checks two additional cases on the server and records the stronger result separately. Hidden verdicts for the current draft survive public and custom runs, reloads and service outages. Editing the program or changing languages requires a fresh check. Only the outcome summary is saved with progress. Earlier independent solves remain in history as self-assessments. Self-assessments count toward practice time and schedule a retry tomorrow. Verified solves drive topic scores, retention, average solve time and track credit.
- Plans and saved results are optional fields in the existing v1 backup and sync document. No migration is required. Draft code is excluded. The leaderboard continues to use flashcard ratings only.
- Find Questions, Card studio, History and Leaderboard under **More**. Reveal a flashcard answer to unlock notes, solutions and full code.

For a complete walkthrough of the codebase, architecture diagrams, data model, Supabase and Cloudflare responsibilities, deployment, security boundaries, and troubleshooting, read the [system and codebase guide](docs/system-guide.md).

## Interview questions

- In **Explore 250** and timed coding rounds, each problem includes the task, input format, expected output, practice constraints and two examples. The first explains why the output follows from the rules. The second gives you a case to try on your own. The examples in the editor are editable copies.
- The Java reference shows the method being assessed. The runner expects a standalone program that parses the displayed input and prints only the requested output. For tasks with multiple valid answers, the examples show one acceptable ordering. The runner accepts alternative orderings where the exercise permits them.
- The limits and input conventions are RecallCode practice choices. The original problem links are available in the study guides. For catalog maintenance, update the corresponding entry in `src/catalog/*-briefs.js` alongside any change to a task or example.
- Daily review asks you to predict an output, explain an approach or analyze its cost. Personal edits and schedules remain intact. Open the problem context to check the requirements before revealing the answer.

## Interview studio

Open **Interviews → Open interview studio** for a technical interview based on pasted résumé bullets, a 30-minute coding mock followed by 15-minute design and 5-minute behavioral practice, or a paired text interview. Design and behavioral timers guide pacing. The debrief and drafts stay in tab storage until cleared. Normal coding results count toward the plan.

For peer practice the interviewer sends an invitation privately. The candidate returns a reply code and the interviewer connects it. Use the same network or opt into Google STUN. Networks requiring a TURN relay may fail. The direct data channel carries only interview messages and question changes. Leaving the studio closes the session.

**Submission history → Review submission** provides a local question, plus per-submission consent for optional on-device AI. Model availability varies by browser. Feedback does not change verified results.

**Progress** compares four rolling seven-day windows and exports aggregate counts in CSV. The readiness forecast estimates a solve rate for similar timed problems from the first attempt on each distinct problem over 28 days. It follows the company or role priority and needs five observations. The Wilson interval describes sampling uncertainty. Self-selection and changing difficulty can bias the estimate.

## Retention and feedback

- **Progress → Mistake notebook** lets you record a cause and a boundary case after a failed or assisted attempt. Notes are backed up and synced with the existing edge-case card, preserving its wording and schedule. If necessary, one new card is due tomorrow. A timed retest opens a blank editor. Only hint-free verified results earn solve credit.
- **Completed** counts distinct problems ever verified. **Verified solves** counts those verified on the latest attempt. **Retained** requires another independent solve on a later day without a subsequent setback. A later miss preserves historical track credit and shows a retry date.
- Mock reports highlight matched phrases and ask you to justify your bounds against your code and the reference. Excerpts and alternative explanations stay in the current tab until the round closes. Saved reports contain coverage indicators only.
- Finishing a design records **Submitted**. Checking all three criteria earns **Self-reviewed** and track credit. Acknowledging the local rubric comparison adds **Reviewed with feedback**. Editing an answer resets the acknowledgement. Feedback is advisory. Reloading a track exercise retains its return destination in browser history.

## Behavioral interviews and company tracks

- **Behavioral** offers eight topics. Paste resume bullets or load a plain text or Markdown file up to 50 KB. Local English keyword rules suggest up to 12 project questions, with follow-ups about metrics, engineering decisions or teamwork. The full resume stays in the dialog. You can opt into saving the selected excerpt with an answer.
- Save up to 50 drafts or stories. Each STAR section accepts up to 1,500 characters. Writing tips use simple rules and the time estimate assumes 130 words per minute. Fill in all four parts to rehearse for two minutes with your notes hidden. No audio is recorded.
- **Tracks** links to employer guidance for [Amazon SDE II](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii), [Atlassian engineering](https://www.atlassian.com/company/careers/resources/interviewing/engineering), [Monzo backend](https://monzo.com/blog/demystifying-the-backend-engineering-interview-process), [Spotify behavioral practice](https://www.lifeatspotify.com/start-your-journey), [Microsoft](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing), [DoorDash](https://careersatdoordash.com/career-areas/engineering/), [Deliveroo](https://deliveroo.engineering/2022/01/14/preparing-for-the-deliveroo-architecture-interview) and [Shopify](https://www.shopify.com/careers/_ea5811c0-0353-4468-a1a5-0ef776748b31). Each roadmap has a core plan, five coding drills and a mock loop with a timed interview, a design and a story. The eight tracks cover 46 distinct coding problems. RecallCode chooses the exercises and practice timers. A sample-verified solve, a design with all three self-checks or a complete story for the topic counts across all matching tracks. Clearing a target keeps your work.
- Saved stories, opted-in excerpts and the selected company are optional fields in v1 backups and account sync. Guests save them in this browser. Avoid confidential project details. Stories do not affect leaderboard scores.

## Practice tools

- **Interviews → Start interview** opens CodeMirror with Java, Python or C++ support. Write a standalone program reading stdin and printing stdout. For Java use a non-public `class Main` with a main method. Each problem has two editable examples. Up to five cases can run per click. Text comparisons ignore trailing whitespace and CRLF differences. A blank expectation displays output without a verdict. These checks cover only the visible inputs.
- **Submit solution** runs the two original examples regardless of edits, then sends the program, language and exercise ID to the Pages Function at `/api/judge`. The function runs two extra cases through Wandbox with saving disabled. Only the verdict and pass counts return to the browser. Network and service failures are retryable. The problem bank is public in the repository, so these checks are intended for practice. They are hidden from the UI and production assets, not secret or tamper-proof.
- **Submission history** lives in IndexedDB. The last 100 submissions per browser profile and account include the program, language, verdict, date, assist status and pass counts. View, copy or delete code from Progress or More. Signed-in and guest histories are separate. No submitted programs enter account sync or exported progress.
- **Editor controls** include a larger workspace, wrapping, font size, Ctrl/Command + Enter for Run and Ctrl/Command + Shift + Enter for Submit. Insert starter creates a language-specific solve function. Simple input formats get typed arguments. Other formats receive lines. Starters report estimated solve time and process peak RSS for Python and C++, or Java heap usage after solving. These metrics are self-reported by the program and include runtime overhead. Submission wall time also includes networking and compilation.
- **Navigation** uses fragment routes such as `#/catalog`, `#/design` and `#/submissions`. Browser history retains screen and catalog filters. Active timed drafts in tab storage take precedence when reloading. The guest entry point loads a search index and public examples. Detailed questions load in groups of 25. Sign-in, imports and mock feedback may load the full collection.
- **Run on Wandbox** sends code, compiler choice and stdin to [Wandbox](https://wandbox.org/) over HTTPS with saving disabled. Keep private data out of the editor and test cases. Only Run and Submit send code. The browser compares results locally, allowing alternate orderings where specified and 1e-6 absolute or relative tolerance on decimal problems. Editing the program, language or cases clears verification. Restore the original examples and run again to qualify. Connectivity, compiler availability, public service quotas and runtime limits can affect runs. The app does not execute arbitrary code on its own server.
- **Adaptive difficulty** uses your five latest distinct graded or assisted problems. Two different hint-free verified solves at a level or higher move the recommendation up, while two recent misses or assisted rounds lower it. Self-assessed solves are skipped. New users start at Easy, or Medium with 4+ years of experience. The default times are 20, 30 and 45 minutes. You can override the level or timer and restrict selection to imported problems.
- **Hints** reveal the pattern, pitfall and approach in order. Any hint makes the round assisted.
- **Discuss my code** asks about a recognizable construct in your draft locally. A follow-up also appears after submitting in mock mode. Editing the program resets that discussion. **Check explanation** includes your reply in the report.
- **Mock interview report** summarizes the strongest applicable test result and looks for justification, an example and explicit time and space bounds. Compare with the reference manually. Code patterns and language cues can be wrong. Saving adds counts, flags, a topic and a verdict to practice history, sync and backups. Reopen recent reports under **Progress**. The conversation and code are excluded from the report. Submitted programs still go to local submission history.
- **Start mock interview** adds three written answers and follow-ups. A browser-local TF-IDF index and rules check for mentions of reasoning, time and space, and boundary tests. These checks can miss good explanations or give credit for keywords. **Ask device AI** optionally uses the browser’s [Prompt API](https://developer.chrome.com/docs/ai/prompt-api) to generate feedback and a follow-up from the problem and conversation. If a model must be downloaded, the app asks first. Browsers without the API keep the local checks. The draft, mock conversation and test cases remain in tab storage until the round is saved or discarded.
- **Explore 250 → Import solved problems** accepts RecallCode IDs such as RC-001, previous problem numbers, slugs, titles or links and files up to 1 MB. CSV and TSV can include a `title`, `slug` or `number` column plus `status`. JSON accepts an array of identifiers or records such as `[{"titleSlug":"two-sum","status":"Accepted"}]`. Only supply solved entries in lists without status. Check the preview before importing. Only matching catalog IDs and practice entries are saved. This is a one-time import with no scraping or credentials. The plan prioritizes imported questions for retesting. Imports do not count as timed solves.
- **Interviews → Problem source → Previous problem revision** limits blind coding rounds and mock interviews to imported problems. Choose Mixed to include every difficulty. Importing directly from Interviews selects this source for the next round.
- **System design drills** include numeric estimates of peak requests per second and replicated storage (decimal GB, 30 days, 5% tolerance), request and schema comparisons, trade-off challenges and a directed reachability check on the diagram. Use the traffic and copy controls to recalculate under different assumptions. API checks look for a method, path and response codes. Compare the semantics and data model manually. Practice choices and inputs save with the exercise. The optional drills do not change the three-checkpoint rubric.
- **Design** offers seven system design and five low-level design exercises with staged constraints, sample responses and self-checks. Answers and checks autosave in this tab per account. Use Save draft for persistence across sessions. Drafts earn no completion credit. Saved answers and rubric checks enter the usual backup and account sync document separately from coding scores. The optional `designs` and `imported` fields are backward compatible with v1 backups.

## Run

Node.js 22 or newer:

```sh
npm ci
npm start
```

Open http://127.0.0.1:4173. The build works without cloud credentials in guest mode. Copy `.env.example` to `.env` to configure Supabase. Only a public project URL and publishable (or legacy anon) key belong in the frontend. Never use a service-role/secret key.

## Features

- Dedicated Profile page with account name/email, sign-in providers, membership date, practice totals, sync controls, sign-out, and links to progress and leaderboard preferences. Signed-in navigation says Profile; sync status appears separately.

- 250 curated questions across arrays, search, sliding windows, linked lists, trees, heaps, graphs, backtracking, dynamic programming and bits.
- Each question has original context, examples, reasoning, complexity, pitfalls, an interview follow-up, full Java code and multiple recall cards.
- Search/filter the catalog, inspect a study guide, and add selected questions to practice. Enrollment preserves existing edits and schedules.
- Visual learning guides for all 250 catalog questions: pattern maps, examples, reasoning steps, practical analogies and complexity. Eleven catalog questions include interactive state traces with alternate examples and edge cases.
- Problem, Notes, Solution and Full code side tabs; question/card CRUD; keyboard review; pause/resume; history; JSON backups.
- Daily new-card budget (default 10) and independent SM-2-inspired schedules. This is not FSRS or Anki-compatible scheduling.
- Optional Supabase GitHub login and account-scoped cloud progress. Guest practice stays separate; importing it into an account requires explicit replacement confirmation.
- Offline edits, optimistic revision checks, explicit conflict choices, and a local recovery copy before conflict resolution.
- Responsive desktop/mobile interface. External execution is optional. There is no submission service for third-party practice sites.

## Hosting

Cloudflare Pages serves the static app and catalog. Supabase Free stores user progress and custom content. See [deployment instructions](docs/deployment.md). Free tiers have quotas and can change; no paid upgrade is needed for this initial setup. Supabase Free projects can pause after inactivity.

Google (including Gmail accounts) and GitHub login buttons are available. Each provider must be configured and enabled in Supabase before it works; see [Google setup](docs/deployment.md#google--gmail-sign-in). Google requests basic identity information, not mailbox access. Public email/password signup needs an external SMTP service because Supabase's default email sender is restricted to project-team addresses. OAuth credentials live only in Supabase, never in the repository or frontend bundle.

## Research and quality

Read the [catalog audit](docs/catalog-audit.md) and [research history](docs/research.md). The current curriculum uses RC-001 through RC-250. Older references are accepted for migration and optional imports.

### Assessment and delivery checks

- The 20-question pilot in `scripts/assessment-pilot.mjs` uses seed 20261224, a targeted boundary and 16 small random inputs per question. Each independent oracle is compared with one named faulty implementation. CI fails if a fault survives. The Java verification job also runs the distinct generated cases against the catalog solutions. These checks stay outside the live two-example and two-hidden-case judge.
- `npm run test:parity` on Linux requires JDK 17+, Python 3.9+ and g++ with C++17. It inserts solutions into the actual Java, Python and C++ starters for RC-059, 103, 149, 175 and 195. The five fixtures cover nested arrays, linked nodes, sparse trees, room adjacency lists and digit grids. A blank editor still accepts standalone programs. 56 custom input formats continue to use raw lines.
- Guest mocks build the local search index from titles, tags and card prompts. Only the active problem group is needed to start. The offline cache still includes all groups. Reloading an active interview preserves its deadline. A failed initial download can be retried without starting the clock.
- Progress shows first later-day retry participation and independent outcomes over closed seven-day windows. Browser-wide counters in `recallcode.health.v1` track startup milliseconds, starts, saved reports, run interruptions, material loading and storage failures. They stay on the device and contain no code, notes, response text or account IDs. Clearing site data resets these counters. They are approximate across simultaneous tabs.

All 250 Java solutions have executable examples and edge cases. These checks do not establish correctness on every input.

## Verification

```sh
npm test
npm run test:java
npm run build
npx playwright install chromium
npm run test:e2e
```

Browser tests stub external execution by default. Set `LIVE_RUNNER=1` to send only the synthetic test programs to Wandbox. Browser AI tests use a simulated language model. Java verification requires JDK 17+ and compares all 500 hidden cases with the corresponding Java reference methods. The build enforces a 400 kB uncompressed initial JavaScript budget, including static imports, and checks that judge files stay outside browser modules. Tests cover scheduler/data invariants, enrollment/compact snapshots, concurrent sync, account separation, actual PostgreSQL row-level security via PGlite, and browser workflows. `docs/java-verification.json` records the Java check. CI repeats checks on Linux.

## Data

Browser storage is scoped to origin and account. Signed-in documents are protected by owner-only RLS and server-side revision checks. Static catalog content is not duplicated per account; snapshots store references plus edits. Backup export expands those references into complete portable content. Export before clearing browser data or replacing a dataset. Cloud sync uses whole-document conflict resolution, not automatic merging or realtime collaboration.

Clearing local storage removes cached progress and login state. Supabase stores signed-in progress; guest data stays in the browser. Google Fonts may be requested for typography. First-party traffic reporting is described below.

RecallCode is independent of external coding platforms. See the [terms](terms.html) and [privacy policy](privacy.html).

## Progress, sounds, and daily push reminders

The Leaderboard tab ranks signed-in, opt-in learners by distinct cards whose latest synced self-rating is Good or Easy. Repeat reviews do not add points; Again/Hard removes a card's point. Custom and paused cards count. This is self-reported recall, not verified correctness. Only a chosen display name, aggregate score, rank and current-user marker are shared with signed-in viewers. Apply `supabase/migrations/202610200002_leaderboard.sql` after the study-sync migration before deploying this feature. See the [leaderboard design](docs/system-guide.md#14-leaderboard).

The Progress tab counts distinct cards reviewed, latest Good/Easy cards, latest Again cards, total attempts, and today's attempts. Green questions have Good/Easy on every active card; red means at least one latest Again; amber is partial/Hard; gray is unreviewed. Paused cards are excluded from question colors, but included in overall card totals. Self-ratings are not automatic answer grading or permanent mastery.

Data & backup contains device-local sound/mute/volume controls and daily push settings. Sounds are original synthesized tones, not Duolingo assets. Notifications use a service worker plus a scheduled Cloudflare Worker/D1 backend and can arrive when the app tab is closed. Browser/device support, notification permissions, battery restrictions, Do Not Disturb, and connectivity affect delivery. iOS/iPadOS users must install the site to the Home Screen. No email or login is required for reminders. Reminders are device-wide, continue after sign-out, and can be turned off in settings or browser permissions.

The server stores a push subscription and local reminder time/timezone under a hashed random device capability, separate from study content. It follows daylight-saving changes, claims each due send before delivery, retries failures with limits, and removes expired endpoints. Initial capacity is 1,000 subscriptions and 10 deliveries per minute; delivery time is approximate. Clearing browser data loses the device capability; revoke notification permission if you want to stop reminders before clearing data.

Backend configuration: `worker/wrangler.toml`, schema: `worker/schema.sql`. Deploy using `wrangler deploy --config worker/wrangler.toml`. `VAPID_PRIVATE_KEY` is a Cloudflare secret; do not rotate it casually because existing subscriptions use its public key. `scripts/setup-push-keys.mjs` refuses to replace existing keys. Frontend `REMINDERS_URL` is a public Worker origin. Scheduled Worker changes and static Pages changes are separate deployments.

References: [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API), [MDN notifications](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API), [WebCrypto Web Push](https://github.com/block65/webcrypto-web-push), [Cloudflare free-plan limits](https://developers.cloudflare.com/workers/platform/limits/).

### Mobile practice

On a phone, open **Install app** on the dashboard or **Install RecallCode** in Data & backup. On iOS use Safari → Share → Add to Home Screen. Launch from the Home Screen before enabling daily notifications. Choose **Daily reminder** to set a local time. Notification clicks open daily review.

After the service worker finishes installing online, the public app shell, quiz and question material are available offline. The worker excludes API calls, account data and URLs with query strings. Guest progress stays in browser storage. Use a connection for account sync, code execution and reminder delivery. Run the production build to generate the offline asset list.

## Traffic dashboard

Open /admin after signing into RecallCode. Deploy the migration supabase/migrations/202612240004_traffic.sql before publishing the frontend. No account is an admin by default. In the Supabase SQL editor grant access only to a verified owner's Auth UUID.

```sql
insert into public.traffic_admins(user_id) values ('<owner-auth-uuid>');
-- To revoke access
delete from public.traffic_admins where user_id = '<owner-auth-uuid>';
```

Counts start after activation. Visits are grouped by a browser ID and a 30-minute inactivity window. The dashboard excludes itself. Disabled storage, opt-outs, automation, blocked requests and offline use can undercount traffic. Counts are client-reported estimates. Public writes can be spoofed. Use upstream rate limits for high traffic. Each page is capped at 1,000 views per visit, date and screen category. Rows older than the 30 UTC dates are removed on the next view.

### Assessment and coaching checks

Run npm test, node scripts/parser-check.mjs (Linux, Java 17, g++17 and Python 3), then npm run test:parity. The parser job executes generated stubs separately from reference solutions. The ordered-group regression tests report surviving mutations separately from the seeded assessment pilot. The compatibility suite runs with npx playwright test --config playwright.compat.js after building.

Progress reports first observations in the last 28 days. scripts/backtest.mjs exports backtest(data) for chronological evaluation on unseen questions within a fixed target and difficulty. Lower Brier scores mean smaller squared errors. Synthetic tests validate the calculation only. Recommended practice records a boolean on the usual saved attempt. The first later-day retry is observational and subject to selection bias. Establish a baseline with consenting learners before testing impact with randomized recommendations. Never infer hiring odds.

For manual review, two engineers should independently score blank, edited, helper and custom programs and sample project interviews. Check that each prompt refers to learner work, elicits a trade-off, exercises failure recovery and requests measurable evidence. Record disagreements before changing the rubric. Test direct peer sessions across home, cellular and managed networks with consent, recording only network category, setup time, success, timeout and fallback. Evaluate relay cost and privacy before adding TURN. Check installed device models separately from the simulated provider. Never record project text, code, invitations or addresses.

Device summaries are optional per completed simulation. They keep up to 20 dates, completion counts and gap labels in this browser per account. Use Delete summaries in the debrief to remove them. Full simulation responses stay in tab storage until cleared. Browser counters represent device activity and cannot identify unique learners.
