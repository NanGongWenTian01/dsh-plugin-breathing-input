/**
 * dsh-plugin-breathing-input
 * Cordis plugin for DeepSeek Harness Web UI.
 * Injects modern glowing breathing-light styles to input boxes and editors.
 */

export const name = "dsh-plugin-breathing-input";

export const defaultConfig = {
  enabled: true,
  duration: "2.4s",
  lightColor: "rgba(77, 171, 247, 0.8)",
  darkColor: "rgba(116, 192, 252, 0.9)",
};

/**
 * Generate breathing light CSS.
 */
export function generateBreathingCSS(config = defaultConfig) {
  const cfg = { ...defaultConfig, ...config };
  if (!cfg.enabled) return "";

  return `
/* --- [dsh-plugin-breathing-input] --- */
@keyframes dsh-breathing-glow-anim {
  0%, 100% {
    box-shadow: 0 0 5px rgba(77, 171, 247, 0.25), 0 0 10px rgba(77, 171, 247, 0.12);
    border-color: rgba(77, 171, 247, 0.4);
  }
  50% {
    box-shadow: 0 0 16px ${cfg.lightColor}, 0 0 30px rgba(77, 171, 247, 0.35);
    border-color: rgba(77, 171, 247, 0.95);
  }
}

@keyframes dsh-breathing-glow-dark-anim {
  0%, 100% {
    box-shadow: 0 0 6px rgba(116, 192, 252, 0.3), 0 0 12px rgba(116, 192, 252, 0.15);
    border-color: rgba(116, 192, 252, 0.45);
  }
  50% {
    box-shadow: 0 0 20px ${cfg.darkColor}, 0 0 38px rgba(116, 192, 252, 0.4);
    border-color: rgba(147, 197, 253, 1);
  }
}

textarea:focus,
input[type="text"]:focus,
input:not([type="checkbox"]):not([type="radio"]):focus,
[contenteditable="true"]:focus,
[data-slate-editor="true"]:focus,
[data-slate-node="element"]:focus-within,
._wrap_1ao1y_1:focus-within,
.dsh-composer-input:focus-within {
  animation: dsh-breathing-glow-anim ${cfg.duration} ease-in-out infinite alternate !important;
  transition: border-color 0.3s ease, box-shadow 0.3s ease !important;
}

body[data-ds-dark-theme] textarea:focus,
body[data-ds-dark-theme] input[type="text"]:focus,
body[data-ds-dark-theme] input:not([type="checkbox"]):not([type="radio"]):focus,
body[data-ds-dark-theme] [contenteditable="true"]:focus,
body[data-ds-dark-theme] [data-slate-editor="true"]:focus,
body[data-ds-dark-theme] [data-slate-node="element"]:focus-within,
body[data-ds-dark-theme] ._wrap_1ao1y_1:focus-within,
body[data-ds-dark-theme] .dsh-composer-input:focus-within {
  animation: dsh-breathing-glow-dark-anim ${cfg.duration} ease-in-out infinite alternate !important;
}
`;
}

/**
 * Injects breathing light CSS style tag into HTML before </head> or </body>.
 */
export function injectBreathingHTML(html, config) {
  const css = generateBreathingCSS(config);
  if (!css) return html;
  const styleTag = `<style id="dsh-breathing-input-plugin">${css}</style>`;
  if (html.includes("</head>")) {
    return html.replace("</head>", `${styleTag}</head>`);
  }
  return `${html}${styleTag}`;
}

/**
 * Cordis apply entrypoint.
 */
export function apply(ctx, config) {
  const mergedConfig = { ...defaultConfig, ...config };

  ctx.inject(["webServer"], (httpCtx) => {
    httpCtx.effect(() => {
      return httpCtx.webServer.tapIndex((html) => injectBreathingHTML(html, mergedConfig));
    }, "dsh-plugin-breathing-input: tap index html for breathing light effect");
  });
}

export default { name, apply, generateBreathingCSS, injectBreathingHTML };
