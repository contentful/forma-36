import React from 'react';
import { cx } from '@emotion/css';
import { Popover, usePopoverContext } from '@contentful/f36-popover';
import { useId, type ExpandProps } from '@contentful/f36-core';
import { useInlineConfigurationPopoverContext } from '../InlineConfigurationPopoverContext';
import {
  InlineConfigurationPopoverPanel,
  type InlineConfigurationPopoverPanelProps,
} from '../InlineConfigurationPopoverPanel/InlineConfigurationPopoverPanel';
import { getInlineConfigurationPopoverContentStyles } from './InlineConfigurationPopoverContent.styles';

export type InlineConfigurationPopoverContentProps = Omit<
  InlineConfigurationPopoverPanelProps,
  'onClose' | 'titleId' | 'descriptionId'
>;

/**
 * The dialog: a `Popover.Content` holding a Panel. It's only rendered while
 * open. Focus goes to the dialog on open, and back to the trigger (or
 * the root's `fallbackFocusRef`) when it closes with focus inside.
 *
 * `testId` and `className` apply to the dialog container, not to the Panel.
 */
export const InlineConfigurationPopoverContent = React.forwardRef<
  HTMLElement,
  ExpandProps<InlineConfigurationPopoverContentProps>
>(function InlineConfigurationPopoverContent(props, ref) {
  const { isOpen } = useInlineConfigurationPopoverContext(
    'InlineConfigurationPopover.Content',
  );
  return isOpen ? <OpenContent {...props} propRef={ref} /> : null;
});

InlineConfigurationPopoverContent.displayName =
  'InlineConfigurationPopoverContent';

function OpenContent(
  props: InlineConfigurationPopoverContentProps & {
    propRef: React.ForwardedRef<HTMLElement>;
  },
) {
  const {
    propRef,
    className,
    testId = 'cf-ui-inline-configuration-popover-content',
    ...panelProps
  } = props;
  const { onClose, fallbackFocusRef } = useInlineConfigurationPopoverContext(
    'InlineConfigurationPopover.Content',
  );
  const styles = getInlineConfigurationPopoverContentStyles();
  const popover = usePopoverContext();
  const titleId = useId(undefined, 'inline-configuration-popover-title');
  const descriptionId = useId(
    undefined,
    'inline-configuration-popover-description',
  );
  const hasDescription = Boolean(panelProps.description);
  const setDescriptionId = popover?.setDescriptionId;

  React.useEffect(() => {
    setDescriptionId?.(hasDescription ? descriptionId : undefined);
    return () => setDescriptionId?.(undefined);
  }, [setDescriptionId, hasDescription, descriptionId]);

  const node = React.useRef<HTMLElement | null>(null);
  const hasFocus = React.useRef(false);

  React.useEffect(() => {
    node.current?.focus({ preventScroll: true });
  }, []);

  React.useEffect(() => {
    const dialog = node.current;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.target !== dialog) return;
      event.preventDefault();
      onClose?.();
    };
    dialog?.addEventListener('keydown', closeOnEscape);
    return () => dialog?.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  const opener = popover?.refs.domReference;

  React.useLayoutEffect(
    () => () => {
      const active = document.activeElement;
      const lostToBody =
        hasFocus.current && (!active || active === document.body);
      if (!lostToBody && !node.current?.contains(active)) return;
      const trigger = opener?.current as HTMLElement | null | undefined;
      const usable = trigger?.isConnected && !trigger.hasAttribute('disabled');
      (usable ? trigger : fallbackFocusRef?.current)?.focus();
    },
    [opener, fallbackFocusRef],
  );

  return (
    <Popover.Content
      ref={(element) => {
        if (element) node.current = element;
        if (typeof propRef === 'function') propRef(element);
        else if (propRef) propRef.current = element;
      }}
      id={popover?.context.floatingId}
      aria-labelledby={titleId}
      className={cx(styles.container, className)}
      testId={testId}
      onFocus={() => {
        hasFocus.current = true;
      }}
      onBlur={(event: React.FocusEvent<HTMLElement>) => {
        const next = event.relatedTarget as Node | null;
        if (next && !event.currentTarget.contains(next))
          hasFocus.current = false;
      }}
    >
      <InlineConfigurationPopoverPanel
        {...panelProps}
        titleId={titleId}
        descriptionId={hasDescription ? descriptionId : undefined}
        onClose={onClose}
      />
    </Popover.Content>
  );
}
