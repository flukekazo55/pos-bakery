Tappable action button — use `primary` (raspberry) for the main flow action, `success` for cash, `info` for transfer/QR, `danger` for void.

```jsx
<Button variant="primary" size="lg" fullWidth onClick={pay}>ชำระเงิน · Pay</Button>
<Button variant="secondary" iconLeft={<Icon name="printer" />}>พิมพ์ใบเสร็จ</Button>
<Button variant="danger" size="sm">ยกเลิกบิล</Button>
```

Variants: `primary` · `secondary` · `ghost` · `success` · `info` · `danger`. Sizes: `sm` (36) · `md` (44) · `lg` (54). Props: `fullWidth`, `loading`, `disabled`, `iconLeft`, `iconRight`. Min height honors the 44px tap target at md/lg.
