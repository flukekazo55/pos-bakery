Centered confirmation modal — use for void-bill and other destructive confirms.

```jsx
<Dialog open={voiding} title="ยกเลิกบิลนี้?" confirmLabel="ยกเลิกบิล" confirmVariant="danger"
        onClose={() => setVoiding(false)} onConfirm={voidBill}>
  รายการทั้งหมดจะถูกล้าง การกระทำนี้ย้อนกลับไม่ได้
</Dialog>
```
