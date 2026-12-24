import base from "./playwright.config.js";
export default {
  ...base,
  testDir: "./tests/compat",
  projects: ["firefox", "webkit"].map((browserName) => ({
    name: browserName,
    use: { browserName, viewport: { width: 390, height: 844 } },
  })),
};
