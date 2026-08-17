# `@canvaskit/storybook`

Mount Capture Kit’s floating capture UI inside Storybook preview.

```bash
npm i -D @canvaskit/storybook @canvaskit/capture
```

`.storybook/preview.ts`:

```ts
import { decorators } from "@canvaskit/storybook/preview";

const preview = { decorators };
export default preview;
```

Or manually:

```ts
import { withCanvasCapture } from "@canvaskit/storybook";

export const decorators = [withCanvasCapture({ force: true })];
```

**Status:** publish-ready under temporary `@canvaskit` scope. Never vendors Figma `capture.js`.
