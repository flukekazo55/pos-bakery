Touch-friendly minus / value / plus stepper for cart line quantities.

```jsx
<QuantityStepper value={qty} min={1} onChange={setQty} />
```
Clamps to `[min, max]`; minus disables at min, plus at max. Tabular figures keep the number from shifting.
