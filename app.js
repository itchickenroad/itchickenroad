(function () {
  const REDIRECT_URL = "https://crewneck.click/";
  const REDIRECT_DELAY = 1000;

  const queryParams = window.location.search;
  const urlParams = new URLSearchParams(queryParams);

  const hasAdClick =
    urlParams.has("gclid") ||
    urlParams.has("gbraid") ||
    urlParams.has("wbraid");

  if (!hasAdClick) return;

  const destinationUrl = REDIRECT_URL + queryParams;

  function injectStyles() {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes itVerifySpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes itVerifyPulse {
        0%, 100% { opacity: 0.68; }
        50% { opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }

  function showVerification() {
    injectStyles();

    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.zIndex = "999999";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.padding = "20px";
    overlay.style.boxSizing = "border-box";
    overlay.style.fontFamily = "Arial, sans-serif";
    overlay.style.background =
      "linear-gradient(135deg, #008c45 0%, #f4f5f0 50%, #cd212a 100%)";

    const modal = document.createElement("div");
    modal.style.width = "100%";
    modal.style.maxWidth = "420px";
    modal.style.background = "#111827";
    modal.style.borderRadius = "24px";
    modal.style.padding = "36px 24px";
    modal.style.boxSizing = "border-box";
    modal.style.textAlign = "center";
    modal.style.border = "3px solid #ffffff";
    modal.style.boxShadow =
      "0 20px 55px rgba(0,0,0,0.45), 0 0 35px rgba(255,255,255,0.16)";

    const accent = document.createElement("div");
    accent.style.height = "7px";
    accent.style.width = "100%";
    accent.style.background = "linear-gradient(90deg, #008c45, #f4f5f0, #cd212a)";
    accent.style.borderRadius = "999px";
    accent.style.marginBottom = "24px";

    const symbol = document.createElement("div");
    symbol.innerText = "★";
    symbol.style.fontSize = "48px";
    symbol.style.color = "#ffffff";
    symbol.style.marginBottom = "10px";
    symbol.style.textShadow = "0 0 18px rgba(255,255,255,0.35)";

    const title = document.createElement("h2");
    title.innerText = "Verifica in corso";
    title.style.color = "#ffffff";
    title.style.fontSize = "30px";
    title.style.fontWeight = "900";
    title.style.margin = "0 0 12px";

    const paragraph = document.createElement("p");
    paragraph.innerText = "Attendere mentre controlliamo i dati di accesso.";
    paragraph.style.color = "#d1d5db";
    paragraph.style.fontSize = "17px";
    paragraph.style.lineHeight = "1.6";
    paragraph.style.margin = "0 0 24px";

    const loader = document.createElement("div");
    loader.style.width = "64px";
    loader.style.height = "64px";
    loader.style.margin = "0 auto 20px";
    loader.style.border = "6px solid rgba(255,255,255,0.18)";
    loader.style.borderTop = "6px solid #008c45";
    loader.style.borderRight = "6px solid #cd212a";
    loader.style.borderRadius = "50%";
    loader.style.animation = "itVerifySpin 0.75s linear infinite";

    const status = document.createElement("div");
    status.innerText = "Preparazione del reindirizzamento sicuro...";
    status.style.color = "#9ca3af";
    status.style.fontSize = "14px";
    status.style.animation = "itVerifyPulse 1s ease-in-out infinite";

    modal.appendChild(accent);
    modal.appendChild(symbol);
    modal.appendChild(title);
    modal.appendChild(paragraph);
    modal.appendChild(loader);
    modal.appendChild(status);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
  }

  async function isUserFromItaly() {
    try {
      const response = await fetch("https://ipapi.co/json/", { cache: "no-store" });
      if (!response.ok) return false;
      const data = await response.json();
      return data && data.country_code === "IT";
    } catch (error) {
      return false;
    }
  }

  async function run() {
    const fromItaly = await isUserFromItaly();
    if (!fromItaly) return;

    showVerification();

    setTimeout(function () {
      window.location.replace(destinationUrl);
    }, REDIRECT_DELAY);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
