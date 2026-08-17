# `@canvaskit/vite-plugin`

Dev-only Vite plugin that injects `@canvaskit/capture/auto`.

```ts
// vite.config.ts
import { canvasCapture } from '@canvaskit/vite-plugin'

export default defineConfig({
  plugins: [canvasCapture()],
})
```

- **Owning PRD:** [figma-docs/02-npm-kit.md](../../figma-docs/02-npm-kit.md)
- **Status:** Phase 1
