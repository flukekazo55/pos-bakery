# Handoff: POS-Bakery — Point-of-Sale App

## Overview
POS-Bakery is a portable point-of-sale app for selling baked goods, built to run in a
webview on **web, phone, and iPad**. Bilingual (ไทย-led + English echo). The full
flow: **Login → browse menu by category → build a cart → take payment (cash / QR
transfer) → calculate change → save the order → review today's sales**, plus void-bill
and product/price settings.

Product flow in one line: `เลือกขนม → ใส่ตะกร้า → คิดเงิน → จ่ายเงิน → บันทึกยอด`.

## About the design files
The files in this bundle are **design references created in HTML/React** — working
prototypes that show the intended look and behavior. They are **not meant to be shipped
as-is**. The task is to **recreate these designs in your target codebase** (React,
Vue, Angular, React Native/webview, SwiftUI, etc.) using its existing patterns,
state-management, and libraries. If no codebase exists yet, pick the most appropriate
stack (the prototype is plain React + design tokens, so a React/Next app is the
shortest path) and implement there.

The design system is already token-driven and component-based, so most of it maps 1:1
to a real implementation: lift the CSS custom properties verbatim, and re-create each
component against them.

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, radii, shadows, and
interactions are all specified below and in the token files. Recreate pixel-perfectly
using your codebase's libraries. Exact values are in `tokens/` and restated in the
Design Tokens section.

---

## Screens / Views

### 1 · Login (`ui_kits/pos/LoginScreen.jsx`)
- **Purpose:** Seller signs in with a 4-digit PIN.
- **Layout:** Full-viewport, warm canvas (`--surface-canvas`) with a faint raspberry
  radial bloom top-center. Centered card, `width: min(380px,100%)`, padding
  `34px 30px 28px`, radius `--radius-2xl` (28px), `--shadow-xl`, 1px `--border-subtle`.
- **Components (top→bottom):** logo mark 58×58 (radius 16, `--shadow-brand`) ·
  wordmark "POS·Bakery" in `--font-h2` (Trirong, the `·` is `--brand`) · subtitle
  `15px --text-tertiary` greeting the seller · a row of 4 PIN dots (14px circles, filled
  `--brand` when entered, else 2px `--border-strong` ring) · numeric **Keypad** (3×4) ·
  a ghost "ข้ามไปก่อน · skip demo" link.
- **Behavior:** Each keypad press fills a dot (max 4). At 4 digits, auto-submits after
  280ms → onLogin. Any PIN works in the demo.

### 2 · POS — menu + cart (`ui_kits/pos/PosScreen.jsx`) — the core screen
- **Purpose:** Browse pastries and build the order.
- **Layout:** Three columns. **Left rail** 84px (`AppShell.jsx` `Rail`) · **menu
  column** flexes · **cart panel** 384px fixed. Menu column = header (68px) + category
  pill row + scrolling product grid. Cart = header + scrolling lines + sticky summary.
- **Menu header:** 68px, white, 1px bottom border. Search **Input** (max 360px, `search`
  icon prefix) on the left; theme-toggle **IconButton** (`moon`/`sun`, soft) on the right.
- **Category pills:** horizontal scroll row, 16/22px padding. `CategoryPill` with item
  count; active pill = solid `--brand` fill, white text.
- **Product grid:** `repeat(auto-fill, minmax(150px,1fr))`, 14px gap. Each `ProductTile`:
  white card, radius `--radius-lg`, `--shadow-xs`; 1:1 thumbnail (image or category
  tint + `croissant` glyph), Thai name `14px/600`, English name `12px --text-tertiary`,
  price in mono `15px --text-brand`. Hover lifts (`--shadow-md` + translateY(-2px));
  press scales 0.98. "ขายดี"/"ใหม่" ribbon top-left; count chip top-right when in cart;
  sold-out dims to 0.55 + "หมด" scrim and disables.
- **Cart panel:** header with `bag` icon, "ตะกร้า", count **Badge** (solid brand), and a
  "ล้าง" clear link. Empty state = centered `bag` glyph + hint. Each `CartLine`: name +
  unit price (mono), `QuantityStepper` (sm), line total (mono), trash `IconButton`
  (danger ghost), 1px bottom divider. **Summary:** Subtotal / Discount rows, then Total
  in mono `28px/700 --text-brand`, then a full-width `lg` **Button** "รับชำระเงิน · Charge
  ฿N" (disabled when cart empty).

### 3 · Payment (`ui_kits/pos/PaymentScreen.jsx`)
- **Purpose:** Take cash or QR/transfer payment, compute change.
- **Layout:** Two columns. **Summary column** 360px (white): back link, "ยอดที่ต้องชำระ"
  overline, amount in Trirong `56px`, then two `PaymentOption` tiles (cash / transfer)
  pinned bottom. **Entry column** flexes, centered.
- **Cash entry:** "รับเงินมา · Tendered" with running mono total; a change row that turns
  `--success-subtle`/green once tendered ≥ total; **Keypad** with quick-cash presets
  (`[total,100,500,1000]` deduped, first 3); a `success` `lg` Button "ยืนยันรับเงิน"
  enabled only when sufficient.
- **Transfer entry:** white card with "สแกนเพื่อจ่าย · PromptPay", a **placeholder QR**
  (25×25 module grid, deterministic — *not scannable, replace with a real PromptPay QR*),
  amount in mono `24px`, and an `info` Button "ลูกค้าโอนแล้ว · Mark as paid".
- **Behavior:** `change = tendered − total`. Confirm → `onComplete({method,tendered,change})`.

### 4 · Receipt / success (`ui_kits/pos/ReceiptScreen.jsx`)
- **Purpose:** Confirm the order was saved.
- **Layout:** Overlay (warm scrim `--surface-overlay`), centered card `min(380px,100%)`,
  radius `--radius-2xl`, `--shadow-xl`. Springy `check` badge (64px, `--success-subtle`),
  "บันทึกออเดอร์แล้ว" + order #, dashed-bordered itemized list, Total/Cash/Change lines
  (change in green), then "พิมพ์" (secondary) + "ออเดอร์ใหม่" (primary) buttons.
- **Behavior:** fade+pop in (`--ease-spring`). "ออเดอร์ใหม่" clears cart, returns to POS,
  fires a success **Toast**.

### 5 · History (`ui_kits/pos/HistoryScreen.jsx`)
- **Purpose:** Review today's sales.
- **Layout:** TopBar "ประวัติการขายวันนี้". Four **Stat** cards (Sales / Orders / Cash /
  Transfer) in a row, then a `Card` table: columns `120px 1fr 120px 120px` — order #
  (mono), time + item count, method **Badge** (cash=success, transfer=info), total (mono,
  right-aligned). Sunken header row with overline labels.

### 6 · Settings (`ui_kits/pos/SettingsScreen.jsx`)
- **Purpose:** Appearance + product/price management (ตั้งค่าสินค้า/ราคา).
- **Layout:** Two columns `300px 1fr`. Left: appearance card with **Switch** rows (dark
  mode, show sold-out, language). Right: products card — header with "เพิ่มสินค้า" button,
  then rows of name/English/price(mono)/edit `IconButton`, sold-out **Badge** where set.

### Chrome (`ui_kits/pos/AppShell.jsx`)
- **Rail** (84px): logo mark, three nav buttons (ขายของ/ประวัติ/ตั้งค่า — active =
  `--brand-subtle` bg + `--text-brand`), seller **Avatar** at the bottom (= logout).
- **TopBar** (68px): Trirong `22px` title + optional subtitle + right slot.

---

## Interactions & behavior
- **Navigation:** single-page state machine. `screen ∈ {login, pos, payment, history,
  settings}` + a `saved` order object that, when set, renders the Receipt overlay.
- **Add to cart:** merge by product id (increment qty if present).
- **Qty/remove:** `QuantityStepper` clamps `[1,99]`; trash removes the line.
- **Checkout:** enabled only when total > 0 → `screen = payment`.
- **Complete payment:** create order id (auto-increment from 1043), prepend to history
  with `new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'})`, show
  Receipt; "ออเดอร์ใหม่" clears + toasts (auto-dismiss 3.2s).
- **Theme:** `data-theme="dark"` toggled on the app root and `<html>`.
- **Motion:** press scale 0.96–0.98 (`--dur-fast` 120ms); tile hover lift (`--dur-base`
  200ms, `--ease-out`); modal/receipt fade+pop (`--ease-spring`); success check spring.
  Respect `prefers-reduced-motion` (already in `tokens/base.css`).
- **Hover/press/selected:** hover = surface tint or shadow lift (never a hue flip);
  press = scale-down + slightly darker surface; selected = solid brand fill OR
  brand-subtle tint + brand border.

## State management
Minimal local state (see `ui_kits/pos/index.html` `App`):
- `loggedIn: boolean`, `screen: string`, `dark: boolean`
- `cart: {id,name,nameEn,price,qty}[]` — derive `total = Σ price·qty`, `count = Σ qty`
- `orders: {id,time,items,total,method}[]` — today's history
- `saved: {id,items,total,payment}|null` — drives the receipt overlay
- `toast: {tone,title,message}|null`

In production, replace the in-memory `data.js` with your catalog API, persist orders to
your backend, and back the seller/PIN with real auth.

## Design tokens
All tokens live in `tokens/` and are restated here. Link `styles.css` (it `@import`s
everything). Dark mode overrides under `[data-theme="dark"]`.

**Brand / color**
- `--brand #E0457B` (raspberry), hover `#C9356B`, active `#A82959`, subtle `#FDECF2`
- Neutrals (warm): canvas `#FBF8F6`, card `#FFFFFF`, text `#1F1A17` / `#6B5F58` /
  `#8C7E76`, borders `#EFE8E3` / `#E4DAD3` / `#D2C5BC`
- Semantic: success `#2E9E6B` (cash) · info `#3B7FC4` (transfer/QR) · danger `#D84B3E`
  (void) · warning `#DE9026`. Secondary caramel `#C8612E`.

**Type**
- Display **Trirong** (serif): hero 62 / h1 38 / h2 30, weight 600, tracking −0.02em
- UI **IBM Plex Sans Thai**: title 20 / body 15 / label 13 / caption 12
- Figures **IBM Plex Mono**, `font-variant-numeric: tabular-nums` for all prices

**Spacing** 4px grid: 4·8·12·16·20·24·32·40·48·64. **Radii** xs6 / sm8 / md12 / lg16 /
xl22 / 2xl28 / pill. **Shadows** warm-tinted xs→xl + `--shadow-brand` (raspberry glow).
**Motion** `--dur-fast 120ms` / `--dur-base 200ms` / `--dur-slow 320ms`; `--ease-out`,
`--ease-spring`. Min tap target **44px**.

## Assets
- `assets/logo-mark.svg` — cupcake tile (the only drawn brand illustration).
- `assets/logo-lockup.svg` — mark + "POS·Bakery" wordmark.
- **Icons:** in-house line set in `components/core/Icon.jsx` (24px grid, 1.75 stroke).
  Swap for **Lucide** (CDN) if you need a wider set — same weight/grid.
- **Fonts:** Google Fonts (Trirong, IBM Plex Sans Thai, IBM Plex Mono) — *substitutes,
  since no brand fonts were supplied. Confirm or replace.*
- **No product photos ship** — tiles fall back to tinted placeholders. Supply real 1:1
  warm-toned shots.

## Files
This whole project IS the handoff — all design references live at the project root:
- `styles.css`, `tokens/` — the full token layer (lift verbatim).
- `components/core|forms|pos|feedback/*.jsx` + `.d.ts` + `.prompt.md` — React primitives
  with prop contracts and usage notes.
- `ui_kits/pos/*` — the full app: `index.html` (orchestrator + state), `LoginScreen.jsx`,
  `PosScreen.jsx`, `PaymentScreen.jsx`, `ReceiptScreen.jsx`, `HistoryScreen.jsx`,
  `SettingsScreen.jsx`, `AppShell.jsx`, `data.js`, plus `README.md`.
- `assets/` — logo SVGs.
- `readme.md` (design guide) and `SKILL.md` (Claude Code skill manifest).

> To run the reference app: open `ui_kits/pos/index.html`. It loads the compiled
> `_ds_bundle.js` at the project root; in your own codebase you'll import the recreated
> components directly instead.
>
> **For Claude Code:** drop this project folder in your repo, then point Claude at
> `SKILL.md` and this `HANDOFF.md` and ask it to recreate any screen in your stack.
