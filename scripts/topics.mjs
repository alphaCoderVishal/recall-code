const guides = {
  Array:
    "State which indices belong to the current window. Trace duplicate values and an empty window before deciding whether two pointers can move monotonically.",
  String:
    "Clarify how characters and case are defined. Test repeated letters and a one-character input, then explain what your frequency counts represent.",
  Matrix:
    "Write down the valid row and column ranges separately. Trace a rectangular grid and decide whether marking cells in place is allowed.",
  "Linked list":
    "Draw the links that must survive each update. Test one node and a change at the head, then explain how you avoid creating a cycle.",
  Stack:
    "Say exactly what the top entry represents. Trace two equal values and decide whether equality triggers a pop.",
  Queue:
    "Identify which item must leave first. Check the transition from one element to empty and account for the cost of removing the front.",
  Heap: "Define the priority and tie breaker. Prove which candidate can be discarded when the heap exceeds its bound.",
  "Binary tree":
    "Define the result a subtree returns to its parent. Compare a balanced tree with a chain when estimating stack space.",
  Trie: "Separate a full word from a prefix. Trace two words sharing the same path and explain the space used by child links.",
  Graph:
    "Clarify edge direction and weights. Trace a disconnected graph with a cycle and explain when a node becomes visited.",
  Grid: "Check whether diagonal steps count. Mark a cell when it enters the queue and trace a blocked starting cell.",
  Backtracking:
    "Identify the choice, rejection rule and undo step. Trace repeated values and decide whether equivalent branches must be skipped.",
  "Dynamic programming":
    "Define one state in words. Derive its transitions from the final choice and trace the smallest inputs before compressing memory.",
  Palindrome:
    "Check odd and even centers separately. Trace repeated characters and clarify how to break ties.",
  "Bit manipulation":
    "Set the integer width and signedness before shifting. Trace zero and the highest set bit.",
  Math: "Bound intermediate values before multiplying. Check rounding on negative numbers and the smallest valid input.",
};
export function topics(questions) {
  return Object.entries(guides)
    .map(([name, guide]) => ({
      name,
      guide,
      path: "/topics/" + name.toLowerCase().replaceAll(" ", "-"),
      items: questions.filter((q) => q.tags.split(",")[0] === name),
    }))
    .filter((g) => g.items.length);
}
export function breadcrumbs(site, links) {
  const itemListElement = links.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: site + path,
  }));
  return (
    '<nav aria-label="Breadcrumb">' +
    links
      .map(([name, path]) => '<a href="' + path + '">' + name + "</a>")
      .join(" / ") +
    '</nav><script type="application/ld+json">' +
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement,
    }).replaceAll("<", "\\u003c") +
    "</script>"
  );
}
