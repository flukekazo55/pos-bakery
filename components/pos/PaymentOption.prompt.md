Large selectable payment-channel tile. Cash selects green, transfer/QR selects blue.

```jsx
<PaymentOption method="cash" title="เงินสด" subtitle="Cash" selected={pay==='cash'} onClick={() => setPay('cash')} />
<PaymentOption method="transfer" title="โอน / QR" subtitle="PromptPay" selected={pay==='transfer'} onClick={() => setPay('transfer')} />
```
