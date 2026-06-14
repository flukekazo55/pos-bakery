A single order-cart row — name, unit price, quantity stepper, line total, remove button.

```jsx
<CartLine name="เค้กส้มยูซุ" price={85} qty={qty} onQty={setQty} onRemove={remove} />
```
Composes `QuantityStepper` and `IconButton`. Line total updates as qty changes.
