Numeric keypad for cash-tendered entry. Stateless; the parent holds the value.

```jsx
<Keypad
  onPress={d => setCash(c => c + d)}
  onBackspace={() => setCash(c => c.slice(0,-1))}
  onClear={() => setCash('')}
  onQuick={amt => setCash(String(amt))}
  quickCash={[100, 500, 1000]}
/>
```
Renders a quick-cash row only when `onQuick` is passed.
