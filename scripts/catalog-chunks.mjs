import { briefFor } from "../src/briefs.js";

// Node scripts use the complete catalog. The browser starts with the fields
// needed for search, planning and migration, then fills the same objects in place.
export function catalogChunks(questions) {
  const groups = [], fronts=[];
 function encode(front,title){
 const suffix=front.startsWith(title)?front.slice(title.length):null;
 if(suffix===null)return front;
 let n=fronts.indexOf(suffix);
 if(n===-1)n=fronts.push(suffix)-1;
 return n;
 }
  const index = questions.map(
    (
      { id, number, title, tags, difficulty, slug, cards, context, examples },
      i,
    ) => {
      const group = Math.floor(i / 25);
      const { testCode, ...entry } = questions[i];
      (groups[group] ??= []).push({ ...entry, brief: briefFor(entry) });
      // seedData builds the two first-visit questions before any async import.
      if (id === "rc-001" || id === "rc-112")
        return { ...entry, brief: briefFor(entry), group };
      return {
        id,
        number,
        title,
        tags,
        pattern: entry.pattern,
        difficulty,
        slug,
        group,
        cards: cards.map(({front})=>encode(front,title)),
        ...([8, 9].includes(number) ? { context, examples } : {}),
      };
    },
  );
  return {
    name: "catalog-chunks",
    setup(build) {
      // Round recovery needs the public examples immediately. Full prompts and
      // explanations travel with their corresponding question groups.
      build.onLoad({ filter: /-briefs\.js$/ }, async ({ path }) => {
        const { pathToFileURL } = await import("node:url");
        const briefs = (await import(pathToFileURL(path))).default;
        const compact = Object.fromEntries(
          Object.entries(briefs).map(([n, { examples }]) => [n, { examples }]),
        );
        return { contents: "export default " + JSON.stringify(compact) };
      });
      build.onLoad({ filter: /[\\/]catalog-data\.js$/ }, () => ({
        contents: `
    const index=${JSON.stringify(index)};
    const fronts=${JSON.stringify(fronts)};for(const q of index)if(typeof q.cards[0]!=="object")q.cards=q.cards.map(v=>({front:typeof v==="number"?q.title+fronts[v]:v}));
    const load=[${groups.map((_, i) => '()=>import("question-group-' + i + '")').join(",")}];
    const byId=new Map(index.map(q=>[q.id,q]));
    const pending=new Map();
    export default index;
    export async function prepare(ids=index.map(q=>q.id)){
      const required=new Set(ids.map(id=>byId.get(id)?.group).filter(Number.isInteger));
      await Promise.all([...required].map(i=>{
        if(!pending.has(i)) pending.set(i,load[i]().then(({default:rows})=>{
          for(const row of rows)Object.assign(byId.get(row.id),row);
        }).catch(error=>{pending.delete(i);throw error}));
        return pending.get(i);
      }));
    }`,
      }));
      build.onResolve({ filter: /^question-group-\d+$/ }, ({ path }) => ({
        path,
        namespace: "questions",
      }));
      build.onLoad({ filter: /.*/, namespace: "questions" }, ({ path }) => ({
        contents:
          "export default " +
          JSON.stringify(groups[Number(path.split("-").pop())]),
      }));
    },
  };
}
