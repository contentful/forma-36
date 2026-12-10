import React from 'react';
import { cx } from '@emotion/css';
import { IconButton } from '@contentful/f36-button';
import { DotsSixVerticalIcon, XIcon } from '@contentful/f36-icons';
import {
  useId,
  type CommonProps,
  type ExpandProps,
  type PropsWithHTMLElement,
} from '@contentful/f36-core';
import { usePopoverContext } from '@contentful/f36-popover';
import { MOVE_STEP, usePanelMove } from '../usePanelMove';
import { getInlineConfigurationPopoverPanelStyles } from './InlineConfigurationPopoverPanel.styles';

const DEFAULT_LABELS = {
  close: 'Close panel',
  move: 'Move panel',
};

const ARROWS: Record<string, [number, number]> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
};

export type InlineConfigurationPopoverPanelProps = PropsWithHTMLElement<
  CommonProps & {
    /** Names the item being configured, e.g. "Blog post" */
    title: string;
    /** Short text under the title, e.g. "Reference, required" */
    description?: React.ReactNode;
    /** Secondary actions such as Reset. Don't add Save or Cancel */
    footer?: React.ReactNode;
    /** The settings. They scroll when the panel reaches its maximum height */
    children?: React.ReactNode;
    /**
     * Shows a drag handle before the title. Drag the header to move the
     * panel, or focus the handle and use the arrow keys (Shift for bigger
     * steps). The position resets when the panel unmounts.
     *
     * @default false
     */
    isDraggable?: boolean;
    /**
     * Shows the Close panel button, which also handles Escape
     */
    onClose?: () => void;
    /** Id of the title, for `aria-labelledby` on a surrounding dialog */
    titleId?: string;
    /** Id of the description, for `aria-describedby` on a surrounding dialog */
    descriptionId?: string;
    /** Accessible names of the buttons. They never contain the title */
    labels?: Partial<typeof DEFAULT_LABELS>;
  },
  'div'
>;

/**
 * Title bar, scrollable body and optional footer. It knows nothing about
 * positioning, so it works docked, inline or inside the popover.
 */
export const InlineConfigurationPopoverPanel = React.forwardRef<
  HTMLDivElement,
  ExpandProps<InlineConfigurationPopoverPanelProps>
>(function InlineConfigurationPopoverPanel(props, propRef) {
  const {
    title,
    description,
    footer,
    children,
    isDraggable = false,
    onClose,
    titleId: titleIdProp,
    descriptionId,
    labels: labelsProp,
    className,
    testId = 'cf-ui-inline-configuration-popover-panel',
    onKeyDown,
    ...rest
  } = props;
  const labels = { ...DEFAULT_LABELS, ...labelsProp };
  const generatedId = useId(undefined, 'inline-configuration-popover-title');
  const titleId = titleIdProp ?? generatedId;
  const styles = getInlineConfigurationPopoverPanelStyles();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const popover = usePopoverContext();
  const position = !popover
    ? undefined
    : popover.isPositioned
      ? `${popover.x},${popover.y}`
      : null;
  const { moveBy, dragProps, style } = usePanelMove(panelRef, position);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const target = event.target as HTMLElement;
    if (
      event.key !== 'Escape' ||
      event.defaultPrevented ||
      !event.currentTarget.contains(target) ||
      target.getAttribute('aria-expanded') === 'true'
    ) {
      return;
    }
    event.preventDefault();
    onClose?.();
  };

  const handleArrowKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const direction = ARROWS[event.key];
    if (!direction) return;
    event.preventDefault();
    const step = event.shiftKey ? MOVE_STEP * 4 : MOVE_STEP;
    moveBy(direction[0] * step, direction[1] * step);
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      {...rest}
      ref={(node) => {
        panelRef.current = node;
        if (typeof propRef === 'function') propRef(node);
        else if (propRef) propRef.current = node;
      }}
      className={cx(styles.panel, className)}
      style={style}
      data-test-id={testId}
      onKeyDown={handleKeyDown}
    >
      <div
        className={cx(styles.header, isDraggable && styles.draggable)}
        {...(isDraggable ? dragProps : {})}
      >
        {isDraggable && (
          <button
            type="button"
            className={styles.handle}
            aria-label={labels.move}
            data-drag-handle
            onKeyDown={handleArrowKey}
          >
            <DotsSixVerticalIcon size="small" />
          </button>
        )}
        <div className={styles.titleBar}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {description && (
            <div id={descriptionId} className={styles.description}>
              {description}
            </div>
          )}
        </div>
        {onClose && (
          <IconButton
            variant="transparent"
            size="small"
            icon={<XIcon size="small" />}
            aria-label={labels.close}
            onClick={onClose}
          />
        )}
      </div>
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
});

InlineConfigurationPopoverPanel.displayName = 'InlineConfigurationPopoverPanel';
