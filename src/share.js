export function downloadCard(score, answers, seconds, days) {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 620;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#10182a";
  ctx.fillRect(0, 0, c.width, c.height);
  function line(text, y, size, color = "white") {
    ctx.fillStyle = color;
    ctx.font = "bold " + size + "px sans-serif";
    ctx.fillText(text, 72, y);
  }
  line("RecallCode  /  Spot the bug", 96, 42, "#86efac");
  line(score + "/5", 240, 110);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle =
      answers[i] === 3 ? "#86efac" : answers[i] ? "#fb967f" : "#64748b";
    ctx.fillRect(72 + i * 120, 295, 96, 96);
  }
  line(seconds + " seconds   ·   " + days + " day streak", 486, 42);
  line(location.host + "/challenge", 562, 32, "#b5caef");
  const a = document.createElement("a");
  a.href = c.toDataURL();
  a.download = "recallcode.png";
  a.click();
}
