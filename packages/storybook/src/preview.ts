/**
 * Drop-in preview helpers for `.storybook/preview.ts`:
 *
 * ```ts
 * import { decorators } from '@canvaskit/storybook/preview'
 * export default { decorators }
 * ```
 */
import { withCanvasCapture } from "./index.js";

export const decorators = [withCanvasCapture({ force: true })];
