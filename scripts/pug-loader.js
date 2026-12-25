const pug = require("pug");

module.exports = function pugLoader(source) {
  const options = typeof this.getOptions === "function" ? this.getOptions() : {};
  const templateName = options.name || "template";

  const { body, dependencies } = pug.compileClientWithDependenciesTracked(source, {
    filename: this.resourcePath,
    basedir: options.basedir || options.root,
    doctype: options.doctype || "html",
    pretty: options.pretty ?? false,
    self: options.self ?? false,
    compileDebug: options.compileDebug ?? this.mode === "development",
    globals: ["require", ...(options.globals || [])],
    name: templateName,
    inlineRuntimeFunctions: options.inlineRuntimeFunctions ?? true,
    filters: options.filters,
    plugins: options.plugins,
  });

  if (Array.isArray(dependencies)) {
    for (const dep of dependencies) {
      this.addDependency(dep);
    }
  }

  return `${body}\nmodule.exports = ${templateName};`;
};
