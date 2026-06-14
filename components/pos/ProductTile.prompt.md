Selectable pastry card for the menu grid — tap anywhere to add to cart.

```jsx
<ProductTile name="เค้กส้มยูซุ" nameEn="Yuzu Cake" price={85} badge="ขายดี" qtyInCart={2} onAdd={add} tintIndex={1} />
<ProductTile name="ครัวซองต์" nameEn="Croissant" price={55} soldOut />
```

Falls back to a tinted placeholder + croissant glyph when no `image`. Shows a count chip when `qtyInCart > 0`. `soldOut` dims and disables.
