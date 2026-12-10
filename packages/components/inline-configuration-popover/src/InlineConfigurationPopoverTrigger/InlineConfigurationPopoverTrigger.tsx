import React from 'react';
import { cx } from '@emotion/css';
import { ToggleButton, type ToggleButtonProps } from '@contentful/f36-button';
import { Popover } from '@contentful/f36-popover';
import type { ExpandProps } from '@contentful/f36-core';
import { useInlineConfigurationPopoverContext } from '../InlineConfigurationPopoverContext';
import { getInlineConfigurationPopoverTriggerStyles } from './InlineConfigurationPopoverTrigger.styles';

export type InlineConfigurationPopoverTriggerProps = Omit<
  ToggleButtonProps,
  'onToggle' | 'isActive'
> & {
  /**
   * Called when the button is clicked. Like `Popover`, the popover doesn't
   * open by itself: toggle the root's `isOpen` here.
   */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

/**
 * A native button that opens and closes the popover. It has `aria-expanded`
 * and `aria-controls`, and no `aria-pressed`.
 */
export const InlineConfigurationPopoverTrigger = React.forwardRef<
  HTMLButtonElement,
  ExpandProps<InlineConfigurationPopoverTriggerProps>
>(function InlineConfigurationPopoverTrigger(
  {
    className,
    size = 'small',
    testId = 'cf-ui-inline-configuration-popover-trigger',
    ...rest
  },
  ref,
) {
  const { isOpen } = useInlineConfigurationPopoverContext(
    'InlineConfigurationPopover.Trigger',
  );
  const styles = getInlineConfigurationPopoverTriggerStyles();

  return (
    <Popover.Trigger ref={ref as React.Ref<HTMLElement>}>
      <ToggleButton
        {...rest}
        size={size}
        isActive={isOpen}
        onToggle={() => {}}
        aria-pressed={undefined}
        className={cx(styles.trigger, className)}
        testId={testId}
      />
    </Popover.Trigger>
  );
});

InlineConfigurationPopoverTrigger.displayName =
  'InlineConfigurationPopoverTrigger';
