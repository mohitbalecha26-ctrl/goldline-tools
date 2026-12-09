/* Goldline Tools Store — payment config.
   ============================================================
   HOW TO GO LIVE (full steps in SETUP.md):
   1. Mohit creates a Razorpay account (KYC: PAN + bank + address proof).
      (DONE 9 Dec 2026 — account ACTIVE, KYC approved.)
   2. In Razorpay Dashboard → Payment Links → create TWO links for
      ReelTadka: one in ₹ (India) and one in $ (International).
      India pays ₹35 (launch ₹30); international buyers pay $1
      (launch $0.50). Copy both URLs.
   3. Paste the ₹ link into RAZORPAY_PAYMENT_LINK and the $ link
      into RAZORPAY_PAYMENT_LINK_USD below.
   4. Test-buy once per currency, then the buttons go live automatically.
   ============================================================
   INTERIM OPTION (before Razorpay links exist):
   - Put the Topmate product URL into TOPMATE_FALLBACK_URL.
     INR buy buttons will point there until a Razorpay ₹ link is set.
     Razorpay always wins over Topmate when both are set.
     (Topmate is INR-only — USD buttons stay disabled without a $ link.)
   ============================================================
   NOTHING HERE IS A REAL PAYMENT LINK YET.
   All link fields are empty on purpose — buttons stay visibly disabled
   ("Coming soon") until their currency's link is filled in. Never paste
   a fake/test URL here. Never put a Razorpay KEY or SECRET in this
   file — Payment Links need no key at all.
*/

var STORE_CONFIG = {
  storeName: "Goldline Tools",
  currency: "INR",

  products: {
    reeltadka: {
      name: "ReelTadka",
      price: 35,            // working price (₹) — needs Mohit's OK (₹30 vs ₹35)
      launchPrice: 30,      // launch offer, first 2–3 days (also needs his OK)
      // USD prices — PICKED, NOT APPROVED: $1 regular / $0.50 launch.
      // Mohit must OK these before the $ button goes live (one-line change).
      priceUsd: 1,
      launchPriceUsd: 0.5,
      launchActive: false   // set true when the launch offer starts
    }
  },

  // --- PAYMENT LINKS (fill to go live — one per currency) ---
  RAZORPAY_PAYMENT_LINK: "",       // ₹ link, e.g. "https://rzp.io/l/xxxxxxxxxxxxxx" (₹35)
  RAZORPAY_PAYMENT_LINK_USD: "",   // $ link, e.g. "https://rzp.io/l/yyyyyyyyyyyyyy" ($1)
  TOPMATE_FALLBACK_URL: "",        // e.g. "https://topmate.io/mohitbalecha26/reeltadka" (INR only)

  // --- RAZORPAY CHECKOUT.JS STUB (advanced, optional) ---
  // Payment Links (above) are the simple route and need NO key.
  // Only if we later switch to embedded Razorpay Checkout, uncomment
  // the script tag in the HTML pages and set the key id here:
  //   RAZORPAY_KEY_ID: "rzp_test_xxxxxxxx"  (then replace with live key)
  // The checkout.js snippet itself lives in SETUP.md §5 — do NOT
  // enable it until Razorpay KYC is done and the key is a LIVE key.
  RAZORPAY_KEY_ID: ""
};

/* Button wiring — used by index.html and reeltadka.html.
   Geo-gating (Mohit, 9 Dec 2026): the store shows ONE currency only.
   India is detected locally, with no server and no IP lookup:
   timezone Asia/Kolkata (or Asia/Calcutta) OR browser language en-IN
   / hi. Either signal saying India -> 'inr'; anything else -> 'usd'
   (international is the default). The other currency must never be
   shown. Each currency has its own Razorpay Payment Link; a button
   only goes live when ITS currency's link is set. Topmate fallback
   is INR-only.
   If a currency's link is empty, its buttons stay disabled and show
   their data-coming-soon text. This is deliberate: a button must never
   look like it takes payment when it cannot. */
function detectCurrency() {
  try {
    var tz = "";
    if (typeof Intl !== "undefined" && Intl.DateTimeFormat) {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    }
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "inr";
  } catch (e) { /* fall through to language check */ }
  try {
    var lang = (typeof navigator !== "undefined" && navigator.language) ? String(navigator.language).toLowerCase().replace(/_/g, "-") : "";
    if (lang === "hi" || lang.indexOf("hi-") === 0 || lang === "en-in" || lang.indexOf("en-in-") === 0) return "inr";
  } catch (e) { /* fall through */ }
  return "usd";
}
var STORE_CURRENCY = detectCurrency(); // 'inr' or 'usd' — detected, never toggled

function fmtUsd(n) { return "$" + (Number.isInteger(n) ? n : n.toFixed(2)); }

(function () {
  function displayPrice(p) {
    if (STORE_CURRENCY === "usd") return fmtUsd(p.launchActive ? p.launchPriceUsd : p.priceUsd);
    return "₹" + (p.launchActive ? p.launchPrice : p.price);
  }
  function displayBadge() {
    var p = STORE_CONFIG.products.reeltadka;
    if (STORE_CURRENCY === "usd") return fmtUsd(p.priceUsd) + " • LAUNCH " + fmtUsd(p.launchPriceUsd);
    return "₹" + p.price + " • LAUNCH ₹" + p.launchPrice;
  }
  function displayLaunchPrice() {
    var p = STORE_CONFIG.products.reeltadka;
    if (STORE_CURRENCY === "usd") return fmtUsd(p.launchPriceUsd);
    return "₹" + p.launchPrice;
  }
  function targetFor(currency) {
    if (currency === "usd") {
      if (STORE_CONFIG.RAZORPAY_PAYMENT_LINK_USD) return { url: STORE_CONFIG.RAZORPAY_PAYMENT_LINK_USD };
      return { url: null };
    }
    if (STORE_CONFIG.RAZORPAY_PAYMENT_LINK) return { url: STORE_CONFIG.RAZORPAY_PAYMENT_LINK };
    if (STORE_CONFIG.TOPMATE_FALLBACK_URL) return { url: STORE_CONFIG.TOPMATE_FALLBACK_URL };
    return { url: null };
  }
  function buyLabel() {
    var p = STORE_CONFIG.products.reeltadka;
    if (STORE_CURRENCY === "usd") {
      return "Buy ReelTadka — " + fmtUsd(p.launchActive ? p.launchPriceUsd : p.priceUsd);
    }
    return "Buy ReelTadka — ₹" + (p.launchActive ? p.launchPrice : p.price);
  }
  function refreshBuyButtons() {
    var t = targetFor(STORE_CURRENCY);
    document.querySelectorAll(".buy-btn").forEach(function (btn) {
      if (t.url) {
        btn.removeAttribute("disabled");
        btn.classList.remove("disabled");
        btn.textContent = buyLabel();
        btn.onclick = function () { window.open(t.url, "_blank", "noopener"); };
      } else {
        btn.setAttribute("disabled", "disabled");
        btn.classList.add("disabled");
        btn.onclick = null;
        var soon = btn.getAttribute("data-coming-soon");
        if (soon) btn.textContent = soon;
      }
    });
  }
  function wire() {
    document.querySelectorAll("[data-price-now]").forEach(function (el) {
      el.textContent = displayPrice(STORE_CONFIG.products.reeltadka);
    });
    document.querySelectorAll("[data-price-badge]").forEach(function (el) {
      el.textContent = displayBadge();
    });
    document.querySelectorAll("[data-price-launch]").forEach(function (el) {
      el.textContent = displayLaunchPrice();
    });
    document.querySelectorAll("[data-price-pay]").forEach(function (el) {
      el.textContent = displayPrice(STORE_CONFIG.products.reeltadka);
    });
    document.querySelectorAll("[data-currency-note]").forEach(function (el) {
      el.textContent = (STORE_CURRENCY === "usd") ? "Prices in USD ($)." : "Prices in INR (₹).";
    });
    refreshBuyButtons();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
