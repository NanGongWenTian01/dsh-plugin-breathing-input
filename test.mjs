import assert from "node:assert";
import { defaultConfig, generateBreathingCSS, injectBreathingHTML } from "./lib/index.js";

console.log("Testing dsh-plugin-breathing-input...");

// 1. Test CSS generation
const css = generateBreathingCSS(defaultConfig);
assert(css.includes("dsh-breathing-glow-anim"), "Should include light animation keyframes");
assert(css.includes("dsh-breathing-glow-dark-anim"), "Should include dark animation keyframes");
assert(css.includes("2.4s"), "Should use configured duration");

// 2. Test HTML Injection
const rawHTML = `<!DOCTYPE html><html><head><title>DeepSeek Harness</title></head><body><div id="root"></div></body></html>`;
const injected = injectBreathingHTML(rawHTML, defaultConfig);
assert(injected.includes('<style id="dsh-breathing-input-plugin">'), "Should inject style tag");
assert(injected.includes("</head>"), "Should retain head tag properly");

console.log("All plugin unit tests passed successfully! ✅");
