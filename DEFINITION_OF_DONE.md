# Definition of Done

Every task is finished only when all of these are true:

- Works in the light, dark and holiday themes.
- Works left-to-right and right-to-left (logical classes: `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).
- Responsive at 360, 768, 1024 and 1440 px wide.
- No sideways scrolling at 360 px wide.
- Usable with the keyboard, with a visible focus ring.
- No errors in the browser console.
- `npm run lint`, `npm run typecheck`, `npm run test` and `npm run build` all pass.
- Before a sprint closes, `npm run lighthouse` shows Performance 90 or more, and Accessibility and Best practices at 100, on the main pages.
- Every new package, font or icon is recorded by running `npm run licenses`.
- Committed to Git with a clear message.
