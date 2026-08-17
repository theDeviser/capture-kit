# `@canvaskit/astro`

Thin Astro integration — injects `import '@canvaskit/capture/auto'` in `astro dev`.

```js
// astro.config.mjs
import { defineConfig } from 'astro/config'
import { canvasCapture } from '@canvaskit/astro'

export default defineConfig({
  integrations: [canvasCapture()],
})
```

Never vendors `capture.js`. Prefer Vite/Next packages when those are your primary stack.
