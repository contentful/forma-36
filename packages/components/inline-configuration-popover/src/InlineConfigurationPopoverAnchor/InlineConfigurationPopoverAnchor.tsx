import React from 'react';
import { usePopoverContext } from '@contentful/f36-popover';

export interface InlineConfigurationPopoverAnchorProps {
  /**
   * A single element that accepts a `ref`, usually the row that contains the
   * trigger. The popover lines up with it instead of the trigger.
   */
  children: React.ReactElement;
}

function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
}

/**
 * Positions the popover next to an element other than the trigger, such as
 * the whole row of a list. The trigger keeps focus handling and ARIA.
 */
export const InlineConfigurationPopoverAnchor = React.forwardRef<
  HTMLElement,
  InlineConfigurationPopoverAnchorProps
>(function InlineConfigurationPopoverAnchor({ children }, propRef) {
  const setPositionReference = usePopoverContext()?.refs.setPositionReference;
  const childRef = (children as unknown as { ref?: React.Ref<HTMLElement> })
    .ref;

  const ref = React.useCallback(
    (node: HTMLElement | null) => {
      setPositionReference?.(node);
      assignRef(propRef, node);
      assignRef(childRef, node);
    },
    [setPositionReference, propRef, childRef],
  );

  return React.cloneElement(children as React.ReactElement<{ ref?: unknown }>, {
    ref,
  });
});

InlineConfigurationPopoverAnchor.displayName =
  'InlineConfigurationPopoverAnchor';
