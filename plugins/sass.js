const path = require("path");
const sass = require("sass");

/**
 * Compiles SCSS files to CSS using dart-sass.
 *
 * This plugin replaces the unmaintained metalsmith-sass plugin, which
 * depended on the native node-sass package that no longer compiles with
 * current Node.js versions.
 *
 * Supported options:
 *
 *   includePaths      additional paths to search for imported files
 *   sourceMap         set to true to generate source maps
 *   sourceMapContents set to true to embed the original sources in the
 *                     generated source maps
 */
function sassPlugin(opts) {
  opts = opts || {};

  return function(files, metalsmith, done) {
    const sourceDir = path.resolve(metalsmith.source());
    const includePaths = [sourceDir].concat(opts.includePaths || []);

    try {
      Object.keys(files).forEach(function(file) {
        const basename = path.basename(file);

        if (path.extname(file) !== ".scss") {
          return;
        }

        if (basename.startsWith("_")) {
          // partials are only meant to be imported, remove them from the
          // output
          delete files[file];
          return;
        }

        const data = files[file];

        // dart-sass resolves relative imports against the load paths. There
        // is no containing file when compiling from a string, so the directory
        // of the file itself must be added explicitly.
        const dir = path.dirname(path.join(sourceDir, file));

        const result = sass.compileString(data.contents.toString(), {
          loadPaths: [dir].concat(includePaths),
          quietDeps: true,
          sourceMap: !!opts.sourceMap,
          sourceMapIncludeSources: !!opts.sourceMapContents
        });

        let cssFile = file.replace(/\.scss$/, ".css");
        let css = result.css;

        if (result.sourceMap) {
          files[cssFile + ".map"] = {
            contents: Buffer.from(JSON.stringify(result.sourceMap))
          };
          css += "\n/*# sourceMappingURL=" + path.basename(cssFile) +
              ".map */";
        }

        files[cssFile] = {
          contents: Buffer.from(css)
        };
        delete files[file];
      });
    } catch (e) {
      done(e);
      return;
    }

    done();
  };
}

module.exports = sassPlugin;
