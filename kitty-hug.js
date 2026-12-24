/* by bgtt */
(() => {
  const DEFAULTS = {
    title: "Mmmmwwwaahh 💋",
    message: "Sending you the warmest little cuddle. 🐾",
    buttonText: "Back to your question 💗",
    closeText: "Close",
    kittyImage: "https://i.pinimg.com/originals/69/de/ee/69deee885ca5fe8742306644f4dd558e.gif",
    kittyAlt: "Cute kitty hug",
    hearts: ["♡", "💗", "✧", "💕"]
  };

  const configPromise = fetch("kitty-hug.json")
    .then(response => response.ok ? response.json() : DEFAULTS)
    .catch(() => DEFAULTS);

  function addStyles() {
    if (document.getElementById("kitty-hug-styles")) return;
    const style = document.createElement("style");
    style.id = "kitty-hug-styles";
    style.textContent = `
      .kitty-hug-overlay{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:20px;background:rgba(13,8,25,.76);backdrop-filter:blur(13px);-webkit-backdrop-filter:blur(13px);opacity:0;visibility:hidden;transition:opacity .25s ease,visibility .25s ease}
      .kitty-hug-overlay.is-open{opacity:1;visibility:visible}
      .kitty-hug-card{position:relative;width:min(100%,360px);padding:28px 22px 22px;text-align:center;border:1px solid rgba(255,204,235,.35);border-radius:28px;background:linear-gradient(145deg,rgba(54,35,77,.98),rgba(35,22,54,.98));box-shadow:0 24px 90px rgba(0,0,0,.4),0 0 45px rgba(255,154,211,.13);color:#fff4fb;transform:translateY(15px) scale(.96);transition:transform .3s ease}
      .kitty-hug-overlay.is-open .kitty-hug-card{transform:translateY(0) scale(1)}
      .kitty-hug-close{position:absolute;right:13px;top:11px;width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#ffe5f4;font-size:20px;cursor:pointer}
      .kitty-hug-art{height:180px;display:grid;place-items:center;position:relative;margin:3px 0 12px}
      .kitty-hug-cat{position:relative;display:grid;place-items:center;filter:drop-shadow(0 8px 14px rgba(255,150,210,.2));animation:kitty-bounce 1.8s ease-in-out infinite}
      .kitty-hug-img{width:130px;height:130px;object-fit:cover;border-radius:22px;border:2px solid rgba(255,204,235,.4)}
      .kitty-hug-arms{position:absolute;left:50%;top:118px;transform:translateX(-50%);font-size:36px;letter-spacing:18px;white-space:nowrap;animation:kitty-squeeze 1.8s ease-in-out infinite;pointer-events:none}
      .kitty-hug-heart{position:absolute;font-size:21px;animation:kitty-float 2.4s ease-in-out infinite}
      .kitty-hug-heart.one{top:13px;left:18%}.kitty-hug-heart.two{top:29px;right:16%;animation-delay:.5s}.kitty-hug-heart.three{bottom:12px;right:23%;animation-delay:1s}
      .kitty-hug-title{font-size:23px;line-height:1.2;margin:8px 0;color:#ffe0f0}
      .kitty-hug-message{font-size:14px;line-height:1.6;color:#d9c9e5;margin:0 auto 20px;max-width:270px}
      .kitty-hug-back{width:100%;border:0;border-radius:15px;padding:14px 16px;background:linear-gradient(100deg,#ff9bc9,#c6a5ff);color:#321b3e;font-weight:750;font-size:14px;cursor:pointer;box-shadow:0 8px 24px rgba(220,139,203,.2)}
      @keyframes kitty-bounce{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-9px) rotate(3deg)}}
      @keyframes kitty-squeeze{0%,100%{transform:translateX(-50%) scaleX(.95)}50%{transform:translateX(-50%) scaleX(1.08)}}
      @keyframes kitty-float{0%,100%{transform:translateY(0) scale(.9);opacity:.65}50%{transform:translateY(-12px) scale(1.15);opacity:1}}
      @media(prefers-reduced-motion:reduce){.kitty-hug-cat,.kitty-hug-arms,.kitty-hug-heart{animation:none!important}}
    `;
    document.head.appendChild(style);
  }

  function createPopup(config) {
    if (document.getElementById("kittyHugOverlay")) return;
    const overlay = document.createElement("div");
    overlay.className = "kitty-hug-overlay";
    overlay.id = "kittyHugOverlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "kittyHugTitle");
    overlay.innerHTML = `
      <div class="kitty-hug-card">
        <button class="kitty-hug-close" type="button" aria-label="Close">×</button>
        <div class="kitty-hug-art" aria-hidden="true">
          <span class="kitty-hug-heart one">♡</span><span class="kitty-hug-heart two">💗</span><span class="kitty-hug-heart three">✧</span>
          <div class="kitty-hug-cat">
            <img class="kitty-hug-img" src="${escapeHTML(config.kittyImage)}" alt="${escapeHTML(config.kittyAlt)}" />
          </div>
          <div class="kitty-hug-arms">💋    💋</div>
        </div>
        <h2 class="kitty-hug-title" id="kittyHugTitle">${escapeHTML(config.title)}</h2>
        <p class="kitty-hug-message">${escapeHTML(config.message)}</p>
        <button class="kitty-hug-back" type="button">${escapeHTML(config.buttonText)}</button>
      </div>`;
    document.body.appendChild(overlay);
    const close = () => {
      overlay.classList.remove("is-open");
      document.body.style.overflow = "";
      window.setTimeout(() => overlay.remove(), 260);
    };
    overlay.querySelector(".kitty-hug-close").addEventListener("click", close);
    overlay.querySelector(".kitty-hug-back").addEventListener("click", close);
    overlay.addEventListener("click", event => { if (event.target === overlay) close(); });
    document.addEventListener("keydown", function esc(event) {
      if (event.key === "Escape" && document.getElementById("kittyHugOverlay")) {
        close(); document.removeEventListener("keydown", esc);
      }
    });
    requestAnimationFrame(() => {
      overlay.classList.add("is-open");
      document.body.style.overflow = "hidden";
    });
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  }

  document.addEventListener("click", async event => {
    const button = event.target.closest("button");
    if (!button || button.textContent.trim() !== "I need a hug first 🤗") return;
    event.preventDefault();
    event.stopImmediatePropagation();
    addStyles();
    const config = await configPromise;
    createPopup({ ...DEFAULTS, ...config });
  }, true);
})();
