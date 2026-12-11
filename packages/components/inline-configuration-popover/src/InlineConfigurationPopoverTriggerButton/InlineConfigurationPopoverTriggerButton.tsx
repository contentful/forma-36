import React from 'react';
import { ToggleButton, type ToggleButtonProps } from '@contentful/f36-button';
import { Popover } from '@contentful/f36-popover';
import type { ExpandProps } from '@contentful/f36-core';
import { useInlineConfigurationPopoverContext } from '../InlineConfigurationPopoverContext';

export type InlineConfigurationPopoverTriggerButtonProps = Omit<
  ToggleButtonProps,
  'isActive' | 'onToggle'
> & {
  /**
   * Called when the button is clicked. It doesn't open the popover by
   * itself: toggle the root's `isOpen` here.
   */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

/**
 * A transparent F36 `ToggleButton` that is active while the popover is open.
 * Pass children for a text button, or `icon` and `aria-label` for an
 * icon-only one. It has `aria-expanded` instead of `aria-pressed`.
 */
export const InlineConfigurationPopoverTriggerButton = React.forwardRef<
  HTMLButtonElement,
  ExpandProps<InlineConfigurationPopoverTriggerButtonProps>
>(function InlineConfigurationPopoverTriggerButton(props, ref) {
  const { isOpen } = useInlineConfigurationPopoverContext(
    'InlineConfigurationPopover.TriggerButton',
  );

  return (
    <Popover.Trigger ref={ref as React.Ref<HTMLElement>}>
      <ToggleButton
        size="small"
        variant="transparent"
        testId="cf-ui-inline-configuration-popover-trigger"
        {...props}
        isActive={isOpen}
        onToggle={() => {}}
        aria-pressed={undefined}
      />
    </Popover.Trigger>
  );
});

InlineConfigurationPopoverTriggerButton.displayName =
  'InlineConfigurationPopoverTriggerButton';
