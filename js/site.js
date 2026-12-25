/*
 * Shared page interactions. Add behavior through data attributes:
 * - data-window: marks a reusable window card
 * - data-window-action="shake|minimize|maximize": marks a trigger inside it
 * - data-back: navigates back when browser history is available
 */
(() => {
  const initWindows = (root = document) => {
    root.querySelectorAll("[data-window]").forEach((card) => {
      if (card.dataset.windowReady === "true") return;
      card.dataset.windowReady = "true";
      card.dataset.windowState ||= "normal";

      const setState = (next) => {
        card.dataset.windowState = next;
        card.classList.toggle("is-minimized", next === "minimized");
        card.classList.toggle("is-maximized", next === "maximized");
        card.dispatchEvent(
          new CustomEvent("site:window-state", {
            bubbles: true,
            detail: { state: next },
          })
        );
      };

      card.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-window-action]");
        if (!trigger || !card.contains(trigger)) return;

        const action = trigger.dataset.windowAction;
        if (action === "shake") {
          shake(card);
          return;
        }

        const current = card.dataset.windowState;
        if (action === "minimize") {
          setState(
            current === "minimized" ? "normal" : current === "normal" ? "minimized" : "normal"
          );
        }
        if (action === "maximize") {
          setState(
            current === "maximized" ? "normal" : current === "normal" ? "maximized" : "normal"
          );
        }
      });
    });
  };

  const initBackLinks = (root = document) => {
    root.querySelectorAll("[data-back]").forEach((link) => {
      if (link.dataset.backReady === "true") return;
      link.dataset.backReady = "true";
      link.addEventListener("click", (event) => {
        if (history.length > 1) {
          event.preventDefault();
          history.back();
        }
      });
    });
  };

  const shake = (element) => {
    if (!element?.animate) return;
    element.animate(
      [
        { translate: "0 0" },
        { translate: "-6px 0" },
        { translate: "6px 0" },
        { translate: "0 0" },
      ],
      { duration: 260, easing: "ease-in-out" }
    );
  };

  const init = (root = document) => {
    initWindows(root);
    initBackLinks(root);
  };

  window.SiteUI = Object.freeze({ init, shake });
  init();
})();

