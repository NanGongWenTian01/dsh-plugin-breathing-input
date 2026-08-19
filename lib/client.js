/**
 * dsh-plugin-breathing-input / client.js
 * Client-side module for DeepSeek Harness Web UI.
 */
const STYLE_ID = "dsh-breathing-input-plugin-style";

const CSS_CONTENT = `
@keyframes dsh-breathing-glow-anim {
  0%, 100% {
    box-shadow: 0 0 5px rgba(77, 171, 247, 0.25), 0 0 10px rgba(77, 171, 247, 0.12);
    border-color: rgba(77, 171, 247, 0.4);
  }
  50% {
    box-shadow: 0 0 16px rgba(77, 171, 247, 0.8), 0 0 30px rgba(77, 171, 247, 0.35);
    border-color: rgba(77, 171, 247, 0.95);
  }
}

@keyframes dsh-breathing-glow-dark-anim {
  0%, 100% {
    box-shadow: 0 0 6px rgba(116, 192, 252, 0.3), 0 0 12px rgba(116, 192, 252, 0.15);
    border-color: rgba(116, 192, 252, 0.45);
  }
  50% {
    box-shadow: 0 0 20px rgba(116, 192, 252, 0.9), 0 0 38px rgba(116, 192, 252, 0.4);
    border-color: rgba(147, 197, 253, 1);
  }
}

textarea:focus,
input[type="text"]:focus,
input:not([type="checkbox"]):not([type="radio"]):focus,
[contenteditable="true"]:focus,
[data-slate-editor="true"]:focus,
[data-slate-node="element"]:focus-within,
._wrap_1ao1y_1:focus-within {
  animation: dsh-breathing-glow-anim 2.4s ease-in-out infinite alternate !important;
  transition: border-color 0.3s ease, box-shadow 0.3s ease !important;
}

body[data-ds-dark-theme] textarea:focus,
body[data-ds-dark-theme] input[type="text"]:focus,
body[data-ds-dark-theme] input:not([type="checkbox"]):not([type="radio"]):focus,
body[data-ds-dark-theme] [contenteditable="true"]:focus,
body[data-ds-dark-theme] [data-slate-editor="true"]:focus,
body[data-ds-dark-theme] [data-slate-node="element"]:focus-within,
body[data-ds-dark-theme] ._wrap_1ao1y_1:focus-within {
  animation: dsh-breathing-glow-dark-anim 2.4s ease-in-out infinite alternate !important;
}
`;

export function mount() {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.dataset.plugin = "dsh-plugin-breathing-input";
  style.textContent = CSS_CONTENT;
  document.head.appendChild(style);
  console.log("[dsh-plugin-breathing-input] Mounted breathing light styles.");
}

if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
}
