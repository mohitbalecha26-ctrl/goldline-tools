# Goldline Tools Store — SETUP.md (payments + hosting live karne ke steps)

**Status: NOT LIVE.** Site taiyaar hai, payment link lagna baaki hai.
Ye file sirf Mohit ke liye hai — saare steps wo khud karega. **Password / OTP
kabhi kisi ko mat batana, chat mein mat likhna.**

---

## 1. Razorpay account banao (pehle din ka kaam, ~30 min + KYC wait)

1. **https://razorpay.com** kholo → **Sign Up** → apna business type chuno:
   **Individual / Proprietor** (company register nahi hai, to yehi option).
2. Details bharo: naam (**Mohit Kumar Meghwal** — PAN/bank se match karna chahiye),
   email, phone, business category (digital products / software).
3. **KYC documents** (Razorpay khud maangega, yahin upload karne hain):
   - **PAN card** (Mohit Kumar Meghwal)
   - **Bank account** — cancelled cheque ya bank statement (paisa isi account mein aayega)
   - **Address proof** — Aadhaar / voter ID / passport
   - Website/app URL maange to ye store ka GitHub Pages URL de dena (step 3 ke baad).
4. KYC approve hone mein **1–3 working day** lag sakte hain. Tab tak step 2 aur 3 kar lo.
5. **Paise:** Razorpay account free hai. Har sale par Razorpay ~2% + GST kaat ta hai
   (₹35 ki sale par ~₹0.85). Yehi uska charge hai — koi monthly fee nahi.

> ⚠️ **Koi key/secret kahin paste mat karo.** Is store ko Razorpay ki key/secret
> ki zaroorat NAHI hai — Payment Links bina key ke chalte hain. Agar koi page
> "API key" maange, to wo is store ke liye nahi hai — ruk jao aur SETUP.md §5 padho.

---

## 2. Payment Links banao — DO (KYC approve hote hi, 5 min)

India ₹ mein khareedega, international buyer $ mein — isliye **do links**
chahiye (ek hi product, do currencies):

**Link 1 — India (₹):**
1. Razorpay Dashboard kholo → **Payment Links** (left menu) → **Create Payment Link**.
2. Ye bharo:
   - **Amount: ₹35**
   - **Purpose / Description:** `ReelTadka — Fast-cut reel skill`
   - **Customer details:** blank chhodo (buyer khud bharega)
   - **Receipt / reference:** `REELTADKA-001` (apni marzi se, bas yaad rakhna)
3. **Create** dabao → ek link milega, jaise: `https://rzp.io/l/xxxxxxxxxxxxxx`
4. **Link ko copy karo.**

**Link 2 — International ($):**
1. Wahi **Create Payment Link** dobara — is baar **Currency: USD** chuno.
   (USD links ke liye Razorpay mein International Payments ON hona chahiye —
   dashboard mein check karo; ON nahi hai to pehle activate karwao.)
2. Ye bharo:
   - **Amount: $1**
   - **Purpose / Description:** `ReelTadka — Fast-cut reel skill`
   - **Receipt / reference:** `REELTADKA-001-USD`
3. **Create** dabao → link milega, jaise: `https://rzp.io/l/yyyyyyyyyyyyyy`
4. **Link ko copy karo** — dono links site mein lagani hain (step 4).

5. (Optional, baad mein) Launch offer ke 2–3 din ke liye **do aur links**
   banao — **₹30** aur **$0.50** — aur launch ke din config mein
   `launchActive: true` kar dena (README.md § "Price badalna" dekho).
   Launch links tab tak zaroori nahi jab tak launch shuru na ho.

---

## 3. Store ko GitHub Pages par host karo (₹0, ~15 min)

1. **GitHub** (mohitbalecha26-ctrl) par ek **naya PUBLIC repo** banao:
   naam: `goldline-tools` (yehi naam URL mein dikhega).
2. Is folder `~/workspace/skill-store/` ki saari files repo mein daalo:
   `index.html`, `reeltadka.html`, `style.css`, `config.js`, `README.md`, `SETUP.md`
   (demo/ folder khaali hai abhi — wo bhi daal do, baad mein demo video aayega).
3. Repo → **Settings → Pages** → Source: **Deploy from a branch** →
   Branch: **main**, Folder: **/ (root)** → Save.
4. 1–2 minute mein site live: **`https://mohitbalecha26-ctrl.github.io/goldline-tools/`**
5. Yehi URL Instagram bio (@goldlinewisdom → "Goldline Tools") ke link mein
   lagana hai — bio mein paise ki baat nahi likhni (Mohit ka niyam, 9 Dec).

---

## 4. Payment links site mein lagao (2 min — links milte hi)

1. `config.js` kholo.
2. Ye lines dhoondo:
   `RAZORPAY_PAYMENT_LINK: "",`
   `RAZORPAY_PAYMENT_LINK_USD: "",`
3. Beech mein apne links paste karo:
   `RAZORPAY_PAYMENT_LINK: "https://rzp.io/l/xxxxxxxxxxxxxx",` (₹35 wala)
   `RAZORPAY_PAYMENT_LINK_USD: "https://rzp.io/l/yyyyyyyyyyyyyy",` ($1 wala)
4. Save karo → GitHub repo mein wahi file update karo (upload / push).
5. Site kholo — **Buy button ab on hoga** (gold, clickable). Currency
   auto-detect hoti hai: India se kholo to ₹35 wala link, bahar se kholo
   to $1 wala link — dono links lage hon to har visitor ko sirf apni
   currency dikhegi (koi toggle nahi). Khud ek baar check karo ki button
   Razorpay payment page kholta hai — India se ₹35, VPN/foreign se $1.
6. **Test buy ek baar khud karo** — ₹35 (apne hi card/UPI se) aur $1
   (international card se) — payment aaya, download link mila, sab theek
   hai to hi Instagram par announce karo.

> **Download delivery kaise hogi?** Payment Link ke baad buyer ko file kaise
> milegi — iske 2 tareeke hain, aur dono mein Mohit ka ek faisla baaki hai:
> - **A. Razorpay + manual email (shuru ke liye):** Payment Link ke "Thank you"
>   page / receipt mein download link likh do (Razorpay Payment Link mein
>   "Redirect URL" ya description mein GitHub release / Drive link). Pehle
>   10–20 sales ke liye kaafi hai.
> - **B. Topmate (automatic):** Topmate product page par file upload hoti hai,
>   payment ke baad buyer ko download link apne aap milta hai. Tab Buy button
>   Topmate link par point karega (neeche §6 dekho).
> Pehli sale se pehle ye faisla kar lo — site mein dono ke liye jagah taiyaar hai.

---

## 5. Razorpay checkout.js — sirf advanced option (abhi NAHI chahiye)

Payment Links kaafi hain. Agar kabhi site ke andar hi checkout chahiye
(bina Razorpay page par jaaye), tab ye karna — **pehle sale se pehle nahi:**

1. Razorpay Dashboard → Settings → API Keys → **LIVE key id** nikalo
   (`rzp_live_...`). **Test key (`rzp_test_...`) se asli payment nahi hoga.**
2. `config.js` mein `RAZORPAY_KEY_ID: "rzp_live_..."` bharo.
3. `index.html` aur `reeltadka.html` mein ye line uncomment karo:
   `<script src="https://checkout.razorpay.com/v1/checkout.js"></script>`
4. Checkout tab order create karne ke liye **server chahiye** (order id bina
   server ke nahi banta) — ye ek alag kaam hai, is store mein abhi server
   nahi hai. Isliye Payment Links hi sahi raasta hain. **Key/secret kabhi
   HTML/JS file mein mat daalo** — secret sirf server par rehta hai.

---

## 6. Topmate interim (Razorpay KYC se pehle sales chahiye to)

1. Topmate par product banao (listing draft `~/workspace/skill-product-reelcut/TOPMATE_LISTING.md`
   mein taiyaar hai — publish Mohit ki OK ke baad hi).
2. Product ka URL copy karo, jaise `https://topmate.io/mohitbalecha26/reeltadka`.
3. `config.js` mein `TOPMATE_FALLBACK_URL: "https://topmate.io/..."` bharo.
4. Buy button ab Topmate par le jayega. **Razorpay link lagte hi Razorpay
   jeet jayega** (config.js mein Razorpay ki priority zyada hai) — Topmate
   link hatane ki zaroorat nahi.

---

## 7. Custom domain (baad mein — abhi NAHI)

- Apna domain (jaise `goldlinetools.in`) ~**₹500–800/saal** ka aata hai.
- **Abhi mat khareedo** — pehle free `github.io` URL par sales aane do.
- Domain lena ho to Mohit ki alag se OK chahiye (paise wala faisla hai).
- Domain lene ke baad: GitHub Pages → Custom domain mein daalo, DNS mein
  4 A-records + CNAME lagao (GitHub khud steps batata hai).

---

## Checklist — pehli sale se pehle

- [ ] Razorpay account + KYC approve
- [ ] Payment Link ₹35 bana, URL `config.js` mein dala
- [ ] Download delivery ka faisla (A manual ya B Topmate)
- [ ] GitHub Pages par site live, URL check kiya
- [ ] Test buy ₹35 khud kiya — payment + download dono theek
- [ ] Skill ka naam (ReelTadka) + price (₹30 vs ₹35) + demo video — Mohit ki OK
- [ ] Instagram bio mein store URL lagaya (bio mein price mat likhna)
- [ ] Tabhi reel ad post karo — pehle nahi
