Labelled text field with optional prefix/suffix adornments and focus ring.

```jsx
<Input label="ค้นหาขนม" placeholder="พิมพ์ชื่อ…" prefix={<Icon name="search" size={18} />} />
<Input label="รับเงิน" value={cash} onChange={e => setCash(e.target.value)} prefix="฿" size="lg" />
```

Sizes sm / md / lg. `invalid` flips the border to danger.
