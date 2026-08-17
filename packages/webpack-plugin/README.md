# `@canvaskit/webpack-plugin`

Thin Webpack 5 helper matching the Vite/Next pattern: inject
`import '@canvaskit/capture/auto'` in development.

```js
// webpack.config.js
import { canvasCaptureWebpack } from '@canvaskit/webpack-plugin'

export default {
  plugins: [canvasCaptureWebpack()],
}
```

Prefer `@canvaskit/vite-plugin` or `@canvaskit/next` when those bundlers are available.
Never vendors `capture.js` — the kit loads Figma’s CDN script at runtime.
