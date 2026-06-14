# POS-Bakery — POS App UI Kit

A high-fidelity, click-through recreation of the POS-Bakery point-of-sale app for
selling baked goods. Runs in a webview on **web, phone, and iPad**. Bilingual
(ไทย + English).

## Run
Open `index.html`. It loads the design-system bundle (`_ds_bundle.js`) and composes
the screens from DS components. No build step.

## Flow
`Login (PIN)` → `POS (menu + cart)` → `รับชำระเงิน Payment (cash / QR)` → `บันทึกออเดอร์ Receipt` → back to POS.
The left rail switches between **ขายของ (POS)**, **ประวัติ (today's history)**, and **ตั้งค่า (settings / product & price management)**.

## Screens
| File | Screen | Notes |
|------|--------|-------|
| `LoginScreen.jsx` | Seller PIN login | 4-dot PIN + DS `Keypad`. Any PIN logs in (demo). |
| `PosScreen.jsx` | Menu + cart | Search, category pills, product grid, live cart, totals, charge button. |
| `PaymentScreen.jsx` | Take payment | Cash (keypad + change) or Transfer (PromptPay QR placeholder). |
| `ReceiptScreen.jsx` | Order saved | Success overlay with itemized receipt + change. |
| `HistoryScreen.jsx` | Today's sales | Summary stats + order list. |
| `SettingsScreen.jsx` | Settings | Appearance toggles + product/price list (ตั้งค่าสินค้า/ราคา). |
| `AppShell.jsx` | Rail + TopBar | Shared chrome. |
| `data.js` | Fake catalog | Products, categories, today's orders. |

## Maps to the product spec
1. Login คนขาย · 2. หมวดหมู่ขนม · 3. รายการขนม + ราคา · 4. เพิ่มลงตะกร้า ·
5. แก้จำนวน / ลบสินค้า · 6. คิดราคารวม · 7. รับชำระเงิน (เงินสด / โอน-QR) ·
8. คำนวณเงินทอน · 9. บันทึกออเดอร์ · 10. ประวัติการขายวันนี้ · plus ยกเลิกบิล & ตั้งค่าสินค้า/ราคา.

## Composition
Built entirely from DS primitives — `ProductTile`, `CartLine`, `CategoryPill`,
`PaymentOption`, `Keypad`, `Button`, `Input`, `Switch`, `Badge`, `Card`, `Toast`,
`Icon`, `Avatar`. No bespoke component logic is re-implemented here.
