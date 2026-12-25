const fs = require("fs");
const path = require("path");
const pug = require("pug");

class PugPagesPlugin {
  constructor(options = {}) {
    this.options = {
      pagesDir: options.pagesDir,
      outputDir: options.outputDir || "",
      pretty: options.pretty ?? true,
      locals: options.locals || {},
      pugOptions: options.pugOptions || {},
    };
  }

  apply(compiler) {
    const pluginName = "PugPagesPlugin";
    const { Compilation, sources } = compiler.webpack;

    compiler.hooks.thisCompilation.tap(pluginName, (compilation) => {
      compilation.hooks.processAssets.tap(
        {
          name: pluginName,
          stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
        },
        () => {
          const { pagesDir, outputDir, pretty, locals, pugOptions } = this.options;

          if (!pagesDir || !fs.existsSync(pagesDir)) {
            compilation.errors.push(
              new Error(`[${pluginName}] Pages directory not found: ${pagesDir}`)
            );
            return;
          }

          compilation.contextDependencies.add(pagesDir);

          const pages = fs
            .readdirSync(pagesDir)
            .filter((fileName) => fileName.endsWith(".pug"));

          for (const page of pages) {
            const templatePath = path.join(pagesDir, page);
            compilation.fileDependencies.add(templatePath);

            try {
              const compile = pug.compileFile(templatePath, {
                pretty,
                ...pugOptions,
              });

              if (Array.isArray(compile.dependencies)) {
                for (const dep of compile.dependencies) {
                  compilation.fileDependencies.add(path.resolve(dep));
                }
              }

              const html = compile({ ...locals });
              const htmlName = page.replace(/\.pug$/, ".html");
              const outputPath = outputDir
                ? path.posix.join(outputDir.replace(/\\/g, "/"), htmlName)
                : htmlName;

              const asset = new sources.RawSource(html);
              const assetInfo = { minimized: true };
              if (compilation.getAsset(outputPath)) {
                compilation.updateAsset(outputPath, asset, assetInfo);
              } else {
                compilation.emitAsset(outputPath, asset, assetInfo);
              }
            } catch (error) {
              compilation.errors.push(
                new Error(`[${pluginName}] Error compiling ${page}: ${error.message}`)
              );
            }
          }
        }
      );
    });
  }
}

module.exports = PugPagesPlugin;
