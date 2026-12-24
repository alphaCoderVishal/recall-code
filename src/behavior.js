export const topics = {
  ownership: {
    name: "Ownership",
    question:
      "Tell me about a problem you took on before anyone assigned it to you. What made it worth doing, what did you personally change and what happened?",
    project: "What did you take responsibility for, and why did you step in?",
    probe: "What would have happened if you had left it alone?",
  },
  impact: {
    name: "Customer impact",
    question:
      "Describe a decision you changed after hearing from users. What evidence challenged the original plan, and how did you check the result?",
    project:
      "Which user problem drove this work, and how did you learn about it?",
    probe: "What did you do when different users wanted different things?",
  },
  conflict: {
    name: "Disagreement",
    question:
      "Tell me about a technical decision where you and a teammate disagreed. What did each of you propose, how was the decision made and how did it turn out?",
    project:
      "Where did opinions differ on this project, and how did you reach a decision?",
    probe: "What was the strongest argument for the other option?",
  },
  failure: {
    name: "Learning from failure",
    question:
      "Tell me about a mistake you made that affected a release. Who was affected, how did you respond and what did you change afterwards?",
    project: "What went wrong, and what did you do to help the team recover?",
    probe: "What safeguard did you introduce and how did you test it?",
  },
  ambiguity: {
    name: "Adaptability",
    question:
      "Walk me through a project that changed direction midway. Which commitments did you revisit, how did you explain your decision and what shipped?",
    project: "What changed during this work, and how did you adjust the plan?",
    probe: "What did you decide to drop and who needed to agree?",
  },
  teamwork: {
    name: "Collaboration",
    question:
      "Describe a project that depended on another team. Where did coordination break down, what did you do and how did that affect delivery?",
    project:
      "Who else had to be involved, and how did you coordinate the work?",
    probe: "Which dependency was hardest to manage and why?",
  },
  mentoring: {
    name: "Mentoring",
    question:
      "Tell me about a time you helped another engineer develop a skill. How did you decide what support to give, and what could they do on their own afterwards?",
    project: "How did you identify a skill gap and help someone close it?",
    probe: "What feedback led you to adjust how you coached them?",
  },
  tradeoff: {
    name: "Engineering judgment",
    question:
      "Describe a decision where improving one engineering goal meant compromising another. What options did you compare, which did you choose and how did you assess the outcome?",
    project:
      "Which alternatives did you consider for this project, and why did you choose this approach?",
    probe: "What signal would have made you reverse that decision?",
  },
};

const metric =
  /\d+(?:[.,]\d+)?\s*(?:%|ms\b|x\b|seconds?\b|minutes?\b|hours?\b|users?\b|requests?\b)/i;

export function resumePrompts(text) {
  const lines = text.slice(0, 50000).split(/[\r\n•●▪]+/);
  const choices = new Map();
  for (const line of lines) {
    const cue = line
      .replace(/^[\s*#–—-]+/, "")
      .trim()
      .replace(/\s+/g, " ");
    if (
      cue.length < 18 ||
      /@|https?:|www\.|(?:\d[ .()+-]*){9}/i.test(cue) ||
      cue.split(" ").length < 4
    )
      continue;
    const topic = [
      ["mentoring", /\b(mentor|coach|train|onboard)/i],
      ["failure", /\b(incident|outage|failure|postmortem|rollback)/i],
      ["teamwork", /\b(collaborat|partner|coordinat|cross.team)/i],
      ["ambiguity", /\b(pivot|adapt|changing|unclear)/i],
      ["impact", /\b(user|customer|retention|conversion|adoption)/i],
      ["ownership", /\b(led|owned|launch|drove|initiated)/i],
      [
        "tradeoff",
        /\b(design|built|develop|implement|optimi|deploy|migrat|reduc|scal|improv|integrat|automat|creat|architect|wrote|ship)/i,
      ],
    ].find(([, pattern]) => pattern.test(cue))?.[0];
    if (!topic && !metric.test(cue)) continue;
    const excerpt = cue.length > 280 ? cue.slice(0, 279) + "…" : cue;
    choices.set(excerpt, { cue: excerpt, topic: topic || "tradeoff" });
    if (choices.size === 12) break;
  }
  return [...choices.values()];
}

export function interviewPrompt(topic, cue) {
  const base = topics[topic];
  if (!cue) return base;
  const match = cue.match(metric);
  const probe = match
    ? `You mention ${match[0].trim()}. What was the baseline, how did you measure it and what else could explain it?`
    : /\b(migrat|deploy|rollout|release)/i.test(cue)
      ? "How did you limit risk during the rollout and decide whether to roll back?"
      : /\b(performance|latency|scal|speed|optimi)/i.test(cue)
        ? "Where was the bottleneck and how did you isolate it?"
        : "Which part of this project can you personally take credit for?";
  return {
    ...base,
    question: `“${cue}”\n${base.project}`,
    probe: probe + " " + base.probe,
  };
}

export const stages = [
  ["Situation", "Set the scene. Who was affected and what was at stake?"],
  ["Task", "What were you personally responsible for delivering?"],
  ["Action", "Explain what you did, why and which alternative you considered."],
  ["Result", "What changed? Give a real measure, an observation or a lesson."],
];
export const completeStory = (story) => story.parts.every((p) => p.trim());
export const storyLimit = 50;
export function validStories(stories) {
  return (
    Array.isArray(stories) &&
    stories.length <= storyLimit &&
    new Set(stories.map((s) => s?.id)).size === stories.length &&
    stories.every(
      (s) =>
        s &&
        typeof s.id === "string" &&
        /^[a-zA-Z0-9_-]{1,64}$/.test(s.id) &&
        typeof s.topic === "string" &&
        Object.hasOwn(topics, s.topic) &&
        typeof s.cue === "string" &&
        s.cue.length <= 280 &&
        Array.isArray(s.parts) &&
        s.parts.length === 4 &&
        s.parts.every((p) => typeof p === "string" && p.length <= 1500) &&
        s.parts.some((p) => p.trim()),
    )
  );
}

export function reviewStory(parts) {
  const words = parts.map((p) => p.trim().split(/\s+/).filter(Boolean).length);
  const total = words.reduce((a, b) => a + b, 0);
  const tips = parts.map((p, i) => {
    if (!words[i]) return stages[i][1];
    if (words[i] < 5) return "Add a specific detail. " + stages[i][1];
    if (i === 0 && words[0] > 60)
      return "Shorten the setup to leave more time for your decisions.";
    if ((i === 1 || i === 2) && !/\b(I|my|mine)\b/i.test(p))
      return "Separate your contribution from the team’s. What did you own?";
    if (
      i === 2 &&
      !/\b(because|instead|chose|so that|over|rather|avoid|since|to prevent)\b/i.test(
        p,
      )
    )
      return "Explain why you chose this approach over another option.";
    if (i === 3 && !/\d/.test(p))
      return "Name an observable change or feedback. Include numbers only if you have them.";
    return [
      "Check that the stakes are clear.",
      "Check that your goal is clear.",
      "Be ready to defend that choice.",
      "Explain how you verified the outcome.",
    ][i];
  });
  return {
    tips,
    total,
    seconds: Math.ceil((total * 60) / 130),
    filled: words.filter(Boolean).length,
  };
}
