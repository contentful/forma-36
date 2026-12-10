import React from 'react';
import {
  Popover,
  type PopoverTriggerButtonProps,
} from '@contentful/f36-popover';
import { useInlineConfigurationPopoverContext } from '../InlineConfigurationPopoverContext';

export type InlineConfigurationPopoverTriggerButtonProps =
  PopoverTriggerButtonProps;

/**
 * A transparent `Popover.TriggerButton` that looks active while the popover
 * is open. Pass `title` for a text button, or `icon` and `aria-label` for an
 * icon-only one. It doesn't open the popover by itself: toggle the root's
 * `isOpen` in `onClick`.
 */
export const InlineConfigurationPopoverTriggerButton = React.forwardRef<
  HTMLButtonElement,
  InlineConfigurationPopoverTriggerButtonProps
>(function InlineConfigurationPopoverTriggerButton(props, ref) {
  const { isOpen } = useInlineConfigurationPopoverContext(
    'InlineConfigurationPopover.TriggerButton',
  );

  return (
    <Popover.TriggerButton
      size="small"
      variant="transparent"
      isActive={isOpen}
      testId="cf-ui-inline-configuration-popover-trigger"
      {...props}
      ref={ref}
    />
  );
});

InlineConfigurationPopoverTriggerButton.displayName =
  'InlineConfigurationPopoverTriggerButton';
