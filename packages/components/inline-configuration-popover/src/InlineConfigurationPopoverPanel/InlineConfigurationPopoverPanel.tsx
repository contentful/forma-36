import React from 'react';
import { cx } from '@emotion/css';
import { IconButton } from '@contentful/f36-button';
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsOutCardinalIcon,
  ArrowUpIcon,
  XIcon,
} from '@contentful/f36-icons';
import {
  useId,
  type CommonProps,
  type ExpandProps,
  type PropsWithHTMLElement,
} from '@contentful/f36-core';
import { usePopoverContext } from '@contentful/f36-popover';
import { MOVE_STEP, usePanelMove } from '../usePanelMove';
import { getInlineConfigurationPopoverPanelStyles } from './InlineConfigurationPopoverPanel.styles';

const FOCUSABLE =
  ':is(input:not([type=hidden]), select, textarea, button, a[href], [tabindex]):not(:disabled, [tabindex="-1"])';

const DEFAULT_LABELS = {
  close: 'Close panel',
  move: 'Move panel',
  up: 'Move up',
  down: 'Move down',
  left: 'Move left',
  right: 'Move right',
};

const DIRECTIONS = [
  ['up', ArrowUpIcon, 0, -1],
  ['down', ArrowDownIcon, 0, 1],
  ['left', ArrowLeftIcon, -1, 0],
  ['right', ArrowRightIcon, 1, 0],
] as const;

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
     * Shows a Move panel button with direction buttons, and lets people drag
     * the title bar. The position resets when the panel unmounts.
     *
     * @default false
     */
    isDraggable?: boolean;
    /**
     * Shows the Close panel button, which also handles Escape
     */
    onClose?: () => void;
    /**
     * Moves focus into the panel when it mounts: to the first enabled
     * setting, or to the title when there is none
     *
     * @default false
     */
    focusOnMount?: boolean;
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
    focusOnMount = false,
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
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const moveButtonRef = React.useRef<HTMLButtonElement>(null);
  const [isMoving, setIsMoving] = React.useState(false);
  const popover = usePopoverContext();
  const position = !popover
    ? undefined
    : popover.isPositioned
      ? `${popover.x},${popover.y}`
      : null;
  const { moveBy, dragProps, style } = usePanelMove(panelRef, position);

  React.useEffect(() => {
    if (!focusOnMount) return;
    const first = bodyRef.current?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? titleRef.current)?.focus({ preventScroll: true });
  }, [focusOnMount]);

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
    if (isMoving) {
      setIsMoving(false);
      moveButtonRef.current?.focus();
    } else {
      onClose?.();
    }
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
      <div className={styles.header}>
        <div
          className={cx(styles.titleBar, isDraggable && styles.draggable)}
          {...(isDraggable ? dragProps : {})}
        >
          <h2
            id={titleId}
            ref={titleRef}
            tabIndex={-1}
            className={styles.title}
          >
            {title}
          </h2>
          {description && (
            <div id={descriptionId} className={styles.description}>
              {description}
            </div>
          )}
        </div>
        {isDraggable && (
          <IconButton
            ref={moveButtonRef}
            variant="transparent"
            size="small"
            icon={<ArrowsOutCardinalIcon size="small" />}
            aria-label={labels.move}
            aria-pressed={isMoving}
            onClick={() => setIsMoving(!isMoving)}
          />
        )}
        {isDraggable &&
          isMoving &&
          DIRECTIONS.map(([name, Icon, dx, dy]) => (
            <IconButton
              key={name}
              variant="transparent"
              size="small"
              icon={<Icon size="small" />}
              aria-label={labels[name]}
              onClick={() => moveBy(dx * MOVE_STEP, dy * MOVE_STEP)}
            />
          ))}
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
      <div ref={bodyRef} className={styles.body}>
        {children}
      </div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
});

InlineConfigurationPopoverPanel.displayName = 'InlineConfigurationPopoverPanel';
