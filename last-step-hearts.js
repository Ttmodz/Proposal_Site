
/* Floating hearts ONLY on the final success screen */
(() => {
  const successScreen = document.getElementById("success");

  if (!successScreen) {
    console.warn("Last-step hearts: #success screen was not found.");
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const layer = document.createElement("div");
  layer.id = "last-step-love-hearts";

  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: "9999"
  });

  const style = document.createElement("style");

  style.textContent = `
    #last-step-love-hearts .last-step-heart {
      position: absolute;
      bottom: -42px;
      left: var(--start);
      color: var(--heart-color);
      font-size: var(--heart-size);
      opacity: 0;
      filter: drop-shadow(0 0 8px currentColor);
      animation: lastStepHeartFloat var(--duration) ease-in forwards;
      will-change: transform, opacity;
      user-select: none;
    }

    @keyframes lastStepHeartFloat {
      0% {
        transform: translate3d(0,0,0) rotate(0deg) scale(.65);
        opacity: 0;
      }

      15% {
        opacity: var(--heart-opacity);
      }

      55% {
        transform: translate3d(var(--drift),-60vh,0)
          rotate(18deg) scale(1);
      }

      100% {
        transform: translate3d(
          calc(var(--drift) * -.45),-112vh,0
        ) rotate(-18deg) scale(.75);
        opacity: 0;
      }
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(layer);

  const symbols = ["💗", "💕", "♡", "💖", "♥", "✨"];

  const colors = [
    "#ff9acb",
    "#ffc4e1",
    "#d9a7ff",
    "#ff80b5",
    "#ffffff"
  ];

  let interval = null;

  function createHeart() {
    if (!successScreen.classList.contains("active")) return;

    const heart = document.createElement("span");

    heart.className = "last-step-heart";

    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    const duration = 7 + Math.random() * 5;

    heart.style.setProperty(
      "--start",
      Math.random() * 100 + "%"
    );

    heart.style.setProperty(
      "--duration",
      duration + "s"
    );

    heart.style.setProperty(
      "--heart-size",
      12 + Math.random() * 19 + "px"
    );

    heart.style.setProperty(
      "--drift",
      -70 + Math.random() * 140 + "px"
    );

    heart.style.setProperty(
      "--heart-color",
      colors[Math.floor(Math.random() * colors.length)]
    );

    heart.style.setProperty(
      "--heart-opacity",
      .35 + Math.random() * .45
    );

    layer.appendChild(heart);

    window.setTimeout(
      () => heart.remove(),
      duration * 1000 + 500
    );
  }

  function syncWithCurrentScreen() {
    const isFinalStep =
      successScreen.classList.contains("active");

    if (isFinalStep && interval === null) {

      // Initial hearts
      for (let i = 0; i < 8; i++) {
        window.setTimeout(createHeart, i * 300);
      }

      // Continuous floating hearts
      interval = window.setInterval(createHeart, 650);

    } else if (!isFinalStep && interval !== null) {

      // Stop hearts when leaving the final screen
      window.clearInterval(interval);
      interval = null;

      layer.replaceChildren();
    }
  }

  // Detect when the final screen becomes active
  const observer = new MutationObserver(syncWithCurrentScreen);

  observer.observe(successScreen, {
    attributes: true,
    attributeFilter: ["class"]
  });

  syncWithCurrentScreen();

})();
