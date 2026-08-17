import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    client: "src/client.tsx",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  target: "es2020",
  external: ["next", "react", "react/jsx-runtime", "@canvaskit/capture"],
  esbuildOptions(options) {
    options.jsx = "automatic";
  },
});
