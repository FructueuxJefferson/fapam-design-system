The primary FAPAM wordmark lockup: chick mark + "FAPAM" + optional descriptor line.

```jsx
<Logo />                                   {/* horizontal, on light */}
<Logo layout="stacked" />                  {/* centred, mark above */}
<Logo tone="light" showDescriptor={false} />  {/* compact, on dark header */}
```

Use `tone="light"` on any dark ground. Keep the descriptor on for first/primary placements; drop it (`showDescriptor={false}`) in tight spots like nav bars.
