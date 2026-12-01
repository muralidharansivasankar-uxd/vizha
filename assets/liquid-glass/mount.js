// Upgrades every [data-glass] element into a Liquid Glass button, including ones the page adds later.
// The original element stays in the DOM (hidden) so existing handlers and form submit keep working.
import React from "react";
import { createRoot } from "react-dom/client";
import LiquidGlassButtons from "./LiquidGlassButtons.js";

function upgrade(el) {
  if (el.dataset.glassDone) return;
  el.dataset.glassDone = "1";
  const label = (el.querySelector(".t") || el).textContent.trim();
  const host = document.createElement("span");
  host.className = "glass-host";
  el.after(host);
  el.style.display = "none";
  createRoot(host).render(
    React.createElement(LiquidGlassButtons, {
      label,
      material: "tinted",
      surface: "light",
      tint: "#7E1420",
      textColor: "#5E0E18",
      icon: "arrow",
      focusColor: "#7E1420",
      padding: el.dataset.glassPad || "16px 26px",
      font: { fontSize: +el.dataset.glassSize || 16, fontFamily: "Onest, sans-serif" },
      onTap: () => el.click(),
    })
  );
}

const scan = (root) => root.querySelectorAll("[data-glass]").forEach(upgrade);
scan(document);
new MutationObserver((muts) => {
  for (const m of muts)
    for (const n of m.addedNodes)
      if (n.nodeType === 1) {
        if (n.matches("[data-glass]")) upgrade(n);
        scan(n);
      }
}).observe(document.body, { childList: true, subtree: true });
