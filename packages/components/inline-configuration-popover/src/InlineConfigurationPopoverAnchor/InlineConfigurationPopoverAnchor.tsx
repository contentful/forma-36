import React from 'react';
import { mergeRefs } from '@contentful/f36-core';
import { usePopoverContext } from '@contentful/f36-popover';

export interface InlineConfigurationPopoverAnchorProps {
  /**
   * A single element that accepts a `ref`, usually the row that contains the
   * trigger. The popover lines up with it instead of the trigger.
   */
  children: React.ReactElement;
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

  const ref = React.useMemo(
    () => mergeRefs(setPositionReference, propRef, childRef),
    [setPositionReference, propRef, childRef],
  );

  return React.cloneElement(children as React.ReactElement<{ ref?: unknown }>, {
    ref,
  });
});

InlineConfigurationPopoverAnchor.displayName =
  'InlineConfigurationPopoverAnchor';
