// Plausible Events API. Use the published canonical URL, never a visitor's query or fragment.
(() => {
  const endpoint = document.currentScript.dataset.endpoint;
  const domain = "dairydatascience.com";
  if (!endpoint || !["https://" + domain, "https://www." + domain].includes(location.origin) ||
      window.top !== window || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  const page = new URL(document.querySelector('link[rel="canonical"]').href);
  if (page.origin !== "https://" + domain || page.pathname !== location.pathname ||
      !/^\/(?:$|(?:writing|talks)\/[a-z0-9-]+\/$)/.test(page.pathname)) return;
  const source = document.referrer && new URL(document.referrer);
  const referrer = source && /^https?:$/.test(source.protocol) && source.origin !== location.origin
    ? source.origin : null;
  fetch(endpoint, {
    method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
    body: JSON.stringify({ n: "pageview", d: domain, u: page.origin + page.pathname, r: referrer }),
  }).catch(() => {});
})();
