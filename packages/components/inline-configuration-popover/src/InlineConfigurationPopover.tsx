import React from 'react';
import { Popover, type PopoverProps } from '@contentful/f36-popover';
import type { ExpandProps } from '@contentful/f36-core';
import { InlineConfigurationPopoverContext } from './InlineConfigurationPopoverContext';

const DEFAULT_OFFSET = 8;

export interface InlineConfigurationPopoverProps extends Pick<
  PopoverProps,
  'isOpen' | 'onClose' | 'placement' | 'offset' | 'usePortal' | 'closeOnBlur'
> {
  children: React.ReactNode;

  /**
   * Gets focus when the popover closes and its trigger is gone or disabled.
   * Without it focus is lost.
   */
  fallbackFocusRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Edits the settings of one item next to that item. Changes apply
 * immediately. It's non-modal: clicking or tabbing outside doesn't close it,
 * only the trigger, the close button and Escape do.
 *
 * Like `Popover`, it is controlled: set `isOpen` from the trigger's `onClick`
 * and reset it in `onClose`.
 */
export function InlineConfigurationPopover(
  props: ExpandProps<InlineConfigurationPopoverProps>,
) {
  const {
    children,
    isOpen = false,
    onClose,
    fallbackFocusRef,
    closeOnBlur = true,
    placement = 'left-start',
    offset = DEFAULT_OFFSET,
    usePortal = false,
  } = props;

  const context = React.useMemo(
    () => ({ onClose, fallbackFocusRef, closeOnBlur }),
    [onClose, fallbackFocusRef, closeOnBlur],
  );

  return (
    <InlineConfigurationPopoverContext.Provider value={context}>
      <Popover
        isOpen={isOpen}
        placement={placement}
        offset={offset}
        usePortal={usePortal}
        closeOnEsc={false}
        closeOnBlur={false}
        closeOnScroll={false}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={false}
      >
        {children}
      </Popover>
    </InlineConfigurationPopoverContext.Provider>
  );
}
