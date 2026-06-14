Transient confirmation banner — e.g. order saved, bill voided.

```jsx
<Toast tone="success" title="บันทึกออเดอร์แล้ว" message="ออเดอร์ #1042 · ฿245" onClose={dismiss} />
```
Render it inside a fixed-position container; parent owns auto-dismiss timing.
