(() => {
  function repairHomeLayout() {
    if (!document.querySelector("header") || !document.querySelector("main")) return;

    // The homepage's CSS was missing its opening <style> tag, so browsers
    // displayed the rules as text instead of applying them. Remove that text
    // and apply a small, responsive set of safe defaults while preserving the
    // existing page content and Font Awesome stylesheet link.
    const header = document.querySelector("body > header");
    let node = document.body.firstChild;
    while (node && node !== header) {
      const next = node.nextSibling;
      if (node.nodeType === Node.TEXT_NODE && node.textContent.includes("--primary")) {
        node.remove();
      }
      node = next;
    }

    if (document.getElementById("bhagwal-layout-repair")) return;
    const style = document.createElement("style");
    style.id = "bhagwal-layout-repair";
    style.textContent = `
      :root { color-scheme: light; --primary: #176b52; --primary-dark: #104c3b; --bg: #f3f7f4; --text: #20332b; --muted: #5d7066; }
      html { scroll-behavior: smooth; scroll-padding-top: 1rem; }
      body { margin: 0; background: var(--bg); color: var(--text); font-family: Roboto, Arial, sans-serif; line-height: 1.65; }
      img { max-width: 100%; height: auto; }
      header { padding: clamp(1.5rem, 5vw, 3rem) 1rem; color: #fff; text-align: center; background: linear-gradient(135deg, #176b52, #123f35); }
      header h1 { margin: 0; font-size: clamp(2rem, 6vw, 3.25rem); }
      header p { color: #e2f1e9; }
      nav { display: flex; flex-wrap: wrap; justify-content: center; gap: .55rem; max-width: 1100px; margin: 1.25rem auto 0; }
      nav a { display: inline-flex; align-items: center; min-height: 40px; padding: .4rem .7rem; border-radius: 999px; color: #fff; text-decoration: none; }
      nav a:hover, nav a:focus-visible { background: rgba(255,255,255,.16); text-decoration: none; }
      main { width: min(1100px, 100% - 2rem); margin: 1.5rem auto; padding: 0; }
      main > section { margin: 0 0 1.25rem; padding: clamp(1.1rem, 3vw, 2rem); overflow: hidden; border: 1px solid #e1eae4; border-radius: 18px; background: #fff; box-shadow: 0 8px 26px rgba(20,55,39,.07); }
      h2 { color: var(--primary-dark); line-height: 1.3; }
      p, li { color: var(--text); overflow-wrap: anywhere; }
      a { color: var(--primary); }
      .dashboard { margin-top: 0; }
      .dashboard-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); }
      .dashboard-card { min-width: 0; background: #f7faf8; }
      .dashboard-card:focus-visible, a:focus-visible, button:focus-visible { outline: 3px solid #d5a843; outline-offset: 3px; }
      .hero-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); }
      .media-card img { width: 100%; object-fit: cover; }
      figure { min-width: 0; }
      table { width: 100%; border-collapse: collapse; }
      th, td { padding: .75rem; border: 1px solid #dfe8e2; text-align: left; vertical-align: top; overflow-wrap: anywhere; }
      th { background: #edf5ef; color: var(--primary-dark); }
      iframe, .map-frame { max-width: 100%; }
      input, textarea, button { max-width: 100%; font: inherit; }
      footer { background: #123f35; }
      @media (max-width: 640px) {
        main { width: min(100% - 1rem, 1100px); margin: .75rem auto; }
        main > section { padding: 1rem; border-radius: 14px; }
        nav { gap: .25rem; }
        nav a { padding: .35rem .5rem; font-size: .88rem; }
        table { display: block; overflow-x: auto; white-space: normal; }
        .dashboard-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .65rem; }
        .dashboard-card { padding: .85rem; }
        .map-frame { height: 300px; }
      }
      @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { transition-duration: .01ms !important; } }
    `;
    document.head.appendChild(style);
  }

  repairHomeLayout();

  // Replace this with the Google Analytics 4 Measurement ID (for example: G-XXXXXXXXXX).
  // Analytics stays disabled until a real ID is configured.
  const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
  const analyticsReady = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID) &&
    GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";

  if (analyticsReady) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID);

    const analyticsScript = document.createElement("script");
    analyticsScript.async = true;
    analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(analyticsScript);
  }

  function track(eventName, parameters = {}) {
    if (analyticsReady && typeof window.gtag === "function") {
      window.gtag("event", eventName, parameters);
    }
  }

  let deferredInstallPrompt = null;

  function showInstallControl() {
    if (document.getElementById("bhagwal-install-control")) return;

    const control = document.createElement("section");
    control.id = "bhagwal-install-control";
    control.setAttribute("aria-labelledby", "bhagwal-install-title");
    control.style.cssText = "max-width:980px;margin:16px auto;padding:16px;background:#fff;border-radius:14px;box-shadow:0 5px 18px rgba(16,33,35,.08);text-align:center";

    const title = document.createElement("h2");
    title.id = "bhagwal-install-title";
    title.textContent = "Install the Bhagwal App";
    title.style.cssText = "margin:0 0 8px;color:#176b52;font-size:1.35rem";

    const description = document.createElement("p");
    description.textContent = "Add Bhagwal Village to your home screen for quick access.";
    description.style.margin = "0 0 12px";

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Install App";
    button.style.cssText = "border:0;border-radius:10px;background:#176b52;color:#fff;font:inherit;font-weight:700;padding:11px 20px;cursor:pointer";
    button.hidden = true;

    const help = document.createElement("p");
    help.textContent = "If no install button appears, use your browser menu and choose ‘Install app’ or ‘Add to Home Screen’.";
    help.style.cssText = "margin:10px 0 0;color:#50656a;font-size:.9rem";

    control.append(title, description, button, help);
    const header = document.querySelector("header");
    if (header) header.insertAdjacentElement("afterend", control);
    else document.body.prepend(control);

    button.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      track("install_prompt_choice", { outcome: choice.outcome });
      deferredInstallPrompt = null;
      button.hidden = true;
    });

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      button.hidden = false;
      track("install_prompt_available");
    });

    window.addEventListener("appinstalled", () => {
      track("app_install");
      deferredInstallPrompt = null;
      button.hidden = true;
      description.textContent = "Bhagwal Village is installed on your device. Thank you!";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showInstallControl, { once: true });
  } else {
    showInstallControl();
  }
})();
