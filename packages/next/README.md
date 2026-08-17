# `@canvaskit/next`

```ts
// next.config.ts
import { withCanvasCapture } from '@canvaskit/next'
export default withCanvasCapture({})
```

```tsx
// app/layout.tsx (client island or wrap)
'use client'
import { CanvasCapture } from '@canvaskit/next/client'

export function Providers({ children }) {
  return (
    <>
      <CanvasCapture />
      {children}
    </>
  )
}
```

- **Owning PRD:** [figma-docs/02-npm-kit.md](../../figma-docs/02-npm-kit.md)
- **Status:** Phase 1
