# Goldline Tools Store — README.md

**Status: NOT LIVE.** Site taiyaar hai. Payment link lagna baaki hai —
Razorpay KYC + Payment Link (SETUP.md dekho). Tab tak saare Buy button
visibly disabled ("coming soon") hain — koi fake payment nahi.

## Ye store kya hai

Hamari apni dukaan — digital products jo **hamare khud ke hain** (original kaam,
kisi aur ki skill/code/brand ka copy nahi). Instagram @goldlinewisdom
("Goldline Tools") se log yahan aayenge, yahan se khareedenge.

- **Pehla product:** ReelTadka — fast-cut reel skill (Claude skill), ₹35.
- **Aane wale:** ShortsScore extension, StepSnap, AISwitch, ShortsScore Android app.
- **Free (live):** Shorts Title Scorer — GitHub repo (open source).

## File map

| File | Kya hai |
|---|---|
| `index.html` | Store home — hero, featured product, coming-soon grid, how buying works, FAQ |
| `reeltadka.html` | ReelTadka product page — price, demo slot, file list, 7 rules, requirements, limits |
| `style.css` | Shared stylesheet (black + gold #F2C230, mobile-first, no frameworks) |
| `config.js` | **Payment config** — Razorpay Payment Link + Topmate fallback URL yahin dalte hain; Buy button wiring bhi yahin hai |
| `demo/` | Demo video ka ghar — **abhi khaali hai** (placeholder slot, neeche dekho) |
| `SETUP.md` | Payments + hosting live karne ke exact steps (Mohit khud karega) |
| `README.md` | Ye file |

## Payment status (sach)

- **Razorpay:** koi account nahi, koi link nahi. `config.js` mein
  `RAZORPAY_PAYMENT_LINK: ""` khaali hai — isiliye buttons disabled hain.
- **Topmate:** listing draft hai (`~/workspace/skill-product-reelcut/TOPMATE_LISTING.md`),
  publish nahi hua. `TOPMATE_FALLBACK_URL: ""` khaali hai.
- **Buy button logic** (`config.js`): Razorpay link > Topmate fallback > disabled.
  Dono khaali hon to button kabhi payment nahi lega — ye deliberate hai.

## Demo video — status (sach)

- **Site mein demo PLACEHOLDER hai** (reeltadka.html mein `div.demo-slot`).
- Wajah: `~/workspace/skill-product-reelcut/demo/demo_reel.mp4` file disk par
  dikhi (29.98 s, 1080×1920, 30 fps, ~3.6 MB) **lekin UNVERIFIED hai** —
  koi `DEMO_REPORT.md` nahi hai aur skill coordinator ki completion report
  nahi aayi. File banate waqt size badal bhi raha tha (pehle 2.88 MB, phir 3.66 MB),
  isliye usko demo maan kar ship nahi kiya.
- **Swap-in (jab demo verify ho jaye):**
  1. Verified `demo_reel.mp4` ko `skill-store/demo/` mein copy karo.
  2. `reeltadka.html` mein `div.demo-slot` wala block hatao, uski jagah ye daalo:
     `<video controls playsinline preload="metadata" src="demo/demo_reel.mp4" style="width:100%;max-width:300px;border-radius:14px;display:block;margin:18px auto;"></video>`
  3. Is README ki ye line update karo: demo LIVE hai (date + verification ke saath).

## Working values — badal sakte hain (Mohit ki OK baaki)

| Cheez | Abhi site mein | Badalna ho to |
|---|---|---|
| Skill ka naam | **ReelTadka** | `index.html` + `reeltadka.html` + `config.js` (products.reeltadka.name) — teeno jagah |
| Price | **₹35** | `config.js` → `products.reeltadka.price` (saare price display yahin se aate hain) |
| Launch offer | **₹30**, pehle 2–3 din | `config.js` → `launchPrice: 30`, `launchActive: true` (offer shuru hote hi) |
| Demo | placeholder | Upar "Swap-in" steps dekho |

## Kaise update karte hain

- **Price badalna:** sirf `config.js` (price + launchPrice). HTML mein price
  `data-price-now` se aata hai — haath se har jagah badalne ki zaroorat nahi.
  (Buy button ka text abhi HTML mein hard-coded "₹35" hai — price badle to
  button ka text bhi badal dena, ya config se aane dena.)
- **Naya product add karna:** `index.html` mein ek aur card (live ho to `card`,
  coming-soon ho to `card disabled` + `badge soon`), aur uska product page
  `reeltadka.html` jaisa banao.
- **Product live karna:** pehle SETUP.md ka checklist poora karo, phir hi
  `config.js` mein link dalo. Link dalte hi buttons apne aap on ho jayenge.

## Hosting

- **Abhi:** kahin host nahi hai — files sirf `~/workspace/skill-store/` mein hain.
- **Plan:** GitHub Pages (₹0) — repo `goldline-tools` → URL
  `https://mohitbalecha26-ctrl.github.io/goldline-tools/` (steps: SETUP.md §3).
- **Custom domain:** abhi nahi — ~₹500–800/saal, Mohit ki alag OK chahiye.

## Rules (todo mein likh lo)

- Koi fake Buy button nahi — button tabhi on hoga jab asli payment link ho.
- Koi fake demo nahi — demo tabhi lagega jab verify ho.
- Koi fake "live" product nahi — jo live nahi, wo COMING SOON hai.
- Bio mein price nahi (Mohit ka niyam) — price sirf is website par.
- Koi key/secret kabhi HTML/JS mein nahi.
