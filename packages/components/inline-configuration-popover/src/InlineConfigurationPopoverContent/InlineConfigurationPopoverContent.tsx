import React from 'react';
import { css, cx } from '@emotion/css';
import { Popover, usePopoverContext } from '@contentful/f36-popover';
import { mergeRefs, useId, type ExpandProps } from '@contentful/f36-core';
import { useInlineConfigurationPopoverContext } from '../InlineConfigurationPopoverContext';
import {
  InlineConfigurationPopoverPanel,
  type InlineConfigurationPopoverPanelProps,
} from '../InlineConfigurationPopoverPanel/InlineConfigurationPopoverPanel';
import { usePanelMove } from '../usePanelMove';
import { getInlineConfigurationPopoverContentStyles } from './InlineConfigurationPopoverContent.styles';

export type InlineConfigurationPopoverContentProps = Omit<
  InlineConfigurationPopoverPanelProps,
  | 'onClose'
  | 'titleId'
  | 'descriptionId'
  | 'dragProps'
  | 'moveBy'
  | 'withSurface'
  | 'isDraggable'
> & {
  /**
   * Shows a drag handle before the title. People drag the header, or focus
   * the handle and use the arrow keys (16px, Shift for 64px). The position
   * resets when the popover closes.
   *
   * @default true
   */
  isDraggable?: boolean;
};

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
  useInlineConfigurationPopoverContext('InlineConfigurationPopover.Content');
  const isOpen = usePopoverContext()?.isOpen;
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
    isDraggable = true,
    ...panelProps
  } = props;
  const { onClose, fallbackFocusRef, closeOnBlur } =
    useInlineConfigurationPopoverContext('InlineConfigurationPopover.Content');
  const styles = getInlineConfigurationPopoverContentStyles();
  const popover = usePopoverContext();
  if (!popover) {
    throw new Error(
      'InlineConfigurationPopover.Content must be used within an InlineConfigurationPopover',
    );
  }
  const titleId = useId(undefined, 'inline-configuration-popover-title');
  const descriptionId = useId(
    undefined,
    'inline-configuration-popover-description',
  );
  const activeDescriptionId = panelProps.description
    ? descriptionId
    : undefined;
  const { setDescriptionId } = popover;

  React.useEffect(() => {
    setDescriptionId(activeDescriptionId);
    return () => setDescriptionId(undefined);
  }, [setDescriptionId, activeDescriptionId]);

  const node = React.useRef<HTMLElement | null>(null);
  const ref = React.useMemo(() => mergeRefs(node, propRef), [propRef]);
  const position = popover.isPositioned ? `${popover.x},${popover.y}` : null;
  const { moveBy, dragProps, style } = usePanelMove(node, position);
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
  const opener = popover.refs.domReference;

  React.useEffect(() => {
    if (!closeOnBlur) return;
    const closeOnOutsidePress = (event: PointerEvent) => {
      const target = event.target as Element;
      const trigger = opener?.current as Element | null | undefined;
      if (
        target.closest('[data-floating-ui-focusable]') ||
        trigger?.contains(target)
      ) {
        return;
      }
      onClose?.();
    };
    document.addEventListener('pointerdown', closeOnOutsidePress, true);
    return () =>
      document.removeEventListener('pointerdown', closeOnOutsidePress, true);
  }, [closeOnBlur, onClose, opener]);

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
      ref={ref}
      id={popover.context.floatingId}
      aria-labelledby={titleId}
      className={cx(styles.container, css(style), className)}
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
        isDraggable={isDraggable}
        titleId={titleId}
        descriptionId={activeDescriptionId}
        onClose={onClose}
        dragProps={dragProps}
        moveBy={moveBy}
        withSurface={false}
      />
    </Popover.Content>
  );
}
