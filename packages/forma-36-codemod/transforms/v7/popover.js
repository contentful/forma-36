const {
  addProperty,
  attributesToObject,
  createComponent,
  objectToAttributes,
} = require('../../utils');
const { getNonBlankChildren } = require('../../utils/getNonBlankChildren');

module.exports = function updateToV7Popover(file, api) {
  const j = api.jscodeshift;
  let source = file.source;

  source = updateTriggers(j, source, {
    componentName: 'Popover.Trigger',
  });

  return source;
};

function updateTriggers(j, source) {
  return j(source)
    .find(j.JSXElement, {
      openingElement: { name: toJsxName(j, 'Popover.Trigger') },
    })
    .forEach((nodePath) => {
      const children = getNonBlankChildren(nodePath.value);
      // validation
      if (children.length !== 1) {
        console.warn('More than one child');
        return;
      }

      // update

      const button = children[0];

      // TODO: handle edge cases like overlapping props
      if (
        j.JSXOpeningElement.check(button.openingElement) &&
        button.openingElement.name.name === 'Button'
      ) {
        updateTextButtonTrigger(j, nodePath, button);
        return;
      }

      if (
        j.JSXOpeningElement.check(button.openingElement) &&
        button.openingElement.name.name === 'IconButton'
      ) {
        updateIconButtonTrigger(j, nodePath, button);
        return;
      }

      console.warn('Trigger neither icon nor text button');
    })
    .toSource();

  // TODO: remove unused imports (if needed)
}

function updateTextButtonTrigger(j, nodePath, button) {
  const buttonChildren = getNonBlankChildren(button);
  if (buttonChildren.length !== 1) {
    console.warn('More than one button child');
    return;
  }

  const buttonText = buttonChildren[0];
  if (!j.JSXText.check(buttonText)) {
    console.warn('More than one button child');
    return;
  }

  // TODO: use more utils here
  j(nodePath).replaceWith(
    createComponent({
      componentName: 'Popover.TriggerButton',
      props: addProperty(
        objectToAttributes(j, {
          ...attributesToObject(j, nodePath.value.openingElement.attributes),
          ...attributesToObject(j, button.openingElement.attributes),
        }),
        {
          j,
          propertyName: 'title',
          propertyValue: j.stringLiteral(buttonText.value.trim()),
        },
      ),
      // children: nodePath.value.children,
      isSelfClosing: true,
      j,
    }),
  );
}

function updateIconButtonTrigger(j, nodePath, button) {
  // TODO: use more utils here
  j(nodePath).replaceWith(
    createComponent({
      componentName: 'Popover.TriggerButton',
      props: objectToAttributes(j, {
        ...attributesToObject(j, nodePath.value.openingElement.attributes),
        ...attributesToObject(j, button.openingElement.attributes),
      }),

      // children: nodePath.value.children,
      isSelfClosing: true,
      j,
    }),
  );
}

// `Modal.Header` -> JSXMemberExpression, `Modal` -> JSXIdentifier
function toJsxName(j, name) {
  return name
    .split('.')
    .map((part) => ({ name: part }))
    .reduce((object, property) => ({ object, property }));
}
