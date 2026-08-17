import type { Compiler, WebpackPluginInstance } from "webpack";

export interface CanvasCaptureWebpackOptions {
  /** When false, plugin is a no-op. Default: true when NODE_ENV !== production. */
  enabled?: boolean;
}

const BANNER = `/* canvaskit:webpack-plugin */import '@canvaskit/capture/auto';`;

/**
 * Thin Webpack 5 plugin: prepends `import '@canvaskit/capture/auto'` to the
 * first JS entry chunk in development. Prefer Vite/Next helpers when available.
 */
export class CanvasCaptureWebpackPlugin implements WebpackPluginInstance {
  private readonly enabled: boolean;

  constructor(options: CanvasCaptureWebpackOptions = {}) {
    this.enabled =
      options.enabled ?? process.env.NODE_ENV !== "production";
  }

  apply(compiler: Compiler): void {
    if (!this.enabled) return;

    compiler.hooks.thisCompilation.tap(
      "CanvasCaptureWebpackPlugin",
      (compilation) => {
        compilation.hooks.processAssets.tap(
          {
            name: "CanvasCaptureWebpackPlugin",
            stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONS,
          },
          () => {
            const { sources } = compiler.webpack;
            for (const name of Object.keys(compilation.assets)) {
              if (!/\.m?js$/.test(name) || name.includes(".map")) continue;
              const asset = compilation.getAsset(name);
              if (!asset) continue;
              const source = asset.source.source().toString();
              if (source.includes("@canvaskit/capture/auto")) continue;
              compilation.updateAsset(
                name,
                new sources.ConcatSource(BANNER, "\n", asset.source),
              );
              // Only first JS asset — enough for thin helper
              break;
            }
          },
        );
      },
    );
  }
}

export function canvasCaptureWebpack(
  options?: CanvasCaptureWebpackOptions,
): CanvasCaptureWebpackPlugin {
  return new CanvasCaptureWebpackPlugin(options);
}

export default canvasCaptureWebpack;
