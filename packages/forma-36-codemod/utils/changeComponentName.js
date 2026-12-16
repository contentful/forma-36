const { createComponent } = require('./createComponent');

/**
 * Changes component name from componentName to outputComponentName
 * @param {*} j - jscodeshift API
 * @param {*} source - original source code
 * @param {{componentName: string, outputComponentName: string}} params - Object with old component name and new component name
 * @returns source with updated component names
 */
module.exports.changeComponentName = function changeComponentName(
  j,
  source,
  { componentName, outputComponentName },
) {
  return j(source)
    .find(j.JSXElement, {
      openingElement: { name: toJsxName(j, componentName) },
    })
    .forEach((nodePath) => {
      j(nodePath).replaceWith(
        createComponent({
          componentName: outputComponentName,
          props: nodePath.value.openingElement.attributes,
          children: nodePath.value.children,
          isSelfClosing: nodePath.value.openingElement.selfClosing,
          j,
        }),
      );
    })
    .toSource();
};

// `Modal.Header` -> JSXMemberExpression, `Modal` -> JSXIdentifier
function toJsxName(j, name) {
  return name
    .split('.')
    .map((part) => ({ name: part }))
    .reduce((object, property) => ({ object, property }));
}
