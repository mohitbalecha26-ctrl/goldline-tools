/* Goldline Tools Store — payment config.
   ============================================================
   HOW TO GO LIVE (full steps in SETUP.md):
   1. Mohit creates a Razorpay account (KYC: PAN + bank + address proof).
      (DONE 9 Dec 2026 — account ACTIVE, KYC approved.)
   2. In Razorpay Dashboard → Payment Links → create TWO links per
      product: one in ₹ (India) and one in $ (International).
      ReelTadka: India ₹35 (launch ₹30); international $1 (launch $0.50).
      Cinematic Documentary: India ₹35; international $1.
      Copy both URLs per product.
   3. Paste the ₹ link into RAZORPAY_PAYMENT_LINK (ReelTadka) or
      RAZORPAY_PAYMENT_LINK_CINEMATIC (Cinematic Documentary), and the
      $ link into the matching _USD field below.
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
    },
    cinematic: {
      name: "Cinematic Documentary",
      price: 35,            // ₹35, no launch discount
      launchPrice: 35,
      priceUsd: 1,
      launchPriceUsd: 1,
      launchActive: false
    }
  },

  // --- PAYMENT LINKS (fill to go live — one per currency, per product) ---
  RAZORPAY_PAYMENT_LINK: "",       // ReelTadka ₹ link, e.g. "https://rzp.io/l/xxxxxxxxxxxxxx" (₹35)
  RAZORPAY_PAYMENT_LINK_USD: "",   // ReelTadka $ link, e.g. "https://rzp.io/l/yyyyyyyyyyyyyy" ($1)
  RAZORPAY_PAYMENT_LINK_CINEMATIC: "https://rzp.io/rzp/p8U2FMDr",     // Cinematic Documentary ₹ link (₹35) — LIVE 11 Dec 2026, plink_UApZ9GWy19n8pS, ref CINEMATIC-001. BACKUP ONLY since 12 Dec 2026: Topmate auto-delivers the file, Razorpay does not.
  RAZORPAY_PAYMENT_LINK_CINEMATIC_USD: "", // Cinematic Documentary $ link ($1)
  TOPMATE_CINEMATIC_URL: "https://topmate.io/goldlinetools/2455515", // Cinematic Documentary on Topmate (₹35) — LIVE 12 Dec 2026, ZIP auto-delivery. INR buy buttons point here first.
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

/* Button wiring — used by index.html and the product pages.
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
   look like it takes payment when it cannot.
   Products: every price/buy element carries data-product="reeltadka"
   or data-product="cinematic" (missing = "reeltadka", for safety). */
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

function productFor(el) {
  var key = el && el.getAttribute ? el.getAttribute("data-product") : null;
  if (key && STORE_CONFIG.products[key]) return { key: key, p: STORE_CONFIG.products[key] };
  return { key: "reeltadka", p: STORE_CONFIG.products.reeltadka };
}

(function () {
  function displayPrice(p) {
    if (STORE_CURRENCY === "usd") return fmtUsd(p.launchActive ? p.launchPriceUsd : p.priceUsd);
    return "₹" + (p.launchActive ? p.launchPrice : p.price);
  }
  function displayBadge(p) {
    if (STORE_CURRENCY === "usd") return fmtUsd(p.priceUsd) + " • LAUNCH " + fmtUsd(p.launchPriceUsd);
    return "₹" + p.price + " • LAUNCH ₹" + p.launchPrice;
  }
  function displayLaunchPrice(p) {
    if (STORE_CURRENCY === "usd") return fmtUsd(p.launchPriceUsd);
    return "₹" + p.launchPrice;
  }
  function linkFor(currency, key) {
    if (key === "cinematic") {
      if (currency === "usd") return STORE_CONFIG.RAZORPAY_PAYMENT_LINK_CINEMATIC_USD || null;
      // Topmate first: payment ke baad file auto-deliver hoti hai.
      return STORE_CONFIG.TOPMATE_CINEMATIC_URL || STORE_CONFIG.RAZORPAY_PAYMENT_LINK_CINEMATIC || null;
    }
    if (currency === "usd") return STORE_CONFIG.RAZORPAY_PAYMENT_LINK_USD || null;
    if (STORE_CONFIG.RAZORPAY_PAYMENT_LINK) return STORE_CONFIG.RAZORPAY_PAYMENT_LINK;
    if (STORE_CONFIG.TOPMATE_FALLBACK_URL) return STORE_CONFIG.TOPMATE_FALLBACK_URL;
    return null;
  }
  function targetFor(currency, key) {
    return { url: linkFor(currency, key) };
  }
  function buyLabel(prod) {
    var p = prod.p;
    if (STORE_CURRENCY === "usd") {
      return "Buy " + p.name + " — " + fmtUsd(p.launchActive ? p.launchPriceUsd : p.priceUsd);
    }
    return "Buy " + p.name + " — ₹" + (p.launchActive ? p.launchPrice : p.price);
  }
  function refreshBuyButtons() {
    document.querySelectorAll(".buy-btn").forEach(function (btn) {
      var prod = productFor(btn);
      var t = targetFor(STORE_CURRENCY, prod.key);
      if (t.url) {
        btn.removeAttribute("disabled");
        btn.classList.remove("disabled");
        btn.textContent = buyLabel(prod);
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
      el.textContent = displayPrice(productFor(el).p);
    });
    document.querySelectorAll("[data-price-badge]").forEach(function (el) {
      el.textContent = displayBadge(productFor(el).p);
    });
    document.querySelectorAll("[data-price-launch]").forEach(function (el) {
      el.textContent = displayLaunchPrice(productFor(el).p);
    });
    document.querySelectorAll("[data-price-pay]").forEach(function (el) {
      el.textContent = displayPrice(productFor(el).p);
    });
    document.querySelectorAll("[data-currency-note]").forEach(function (el) {
      el.textContent = (STORE_CURRENCY === "usd") ? "Prices in USD ($)." : "Prices in INR (₹).";
    });
    refreshBuyButtons();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
