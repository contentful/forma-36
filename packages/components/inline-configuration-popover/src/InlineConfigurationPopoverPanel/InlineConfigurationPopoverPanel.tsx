import React from 'react';
import { cx } from '@emotion/css';
import tokens from '@contentful/f36-tokens';
import { IconButton } from '@contentful/f36-button';
import { DragHandle } from '@contentful/f36-drag-handle';
import { XIcon } from '@contentful/f36-icons';
import { Caption, Subheading } from '@contentful/f36-typography';
import {
  Flex,
  useId,
  type CommonProps,
  type ExpandProps,
  type PropsWithHTMLElement,
} from '@contentful/f36-core';
import { MOVE_STEP } from '../usePanelMove';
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
    /**
     * Names the item being configured and the dialog, e.g. "Blog post". Text
     * or any inline component, such as a Badge
     */
    title: React.ReactNode;
    /**
     * Short text next to the title, e.g. "Reference, required". It wraps
     * below the title when there isn't room. Text or any inline component
     */
    description?: React.ReactNode;
    /**
     * Slot for inline content between the title and the description, such as
     * a Badge. It isn't part of the dialog's name
     */
    titleBarContent?: React.ReactNode;
    /** Secondary actions such as Reset. Don't add Save or Cancel */
    footer?: React.ReactNode;
    /** The settings. They scroll when the panel reaches its maximum height */
    children?: React.ReactNode;
    /**
     * Shows a drag handle before the title and makes the header draggable.
     * It only moves the panel when `dragProps` and `moveBy` are passed, as
     * `InlineConfigurationPopover.Content` does. Arrow keys on the handle
     * move by 16px (Shift for bigger steps).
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
    /** Pointer handlers that start a drag, spread on the header when `isDraggable` */
    dragProps?: Pick<
      React.HTMLAttributes<HTMLElement>,
      'onMouseDown' | 'onPointerDown'
    >;
    /** Moves whatever contains the panel by a delta in px, for the drag handle's arrow keys */
    moveBy?: (dx: number, dy: number) => void;
    /**
     * Draws the white background, radius and shadow. Turn it off when
     * the surrounding element already is the surface.
     *
     * @default true
     */
    withSurface?: boolean;
  },
  'div'
>;

/**
 * Title bar, scrollable body and optional footer. It knows nothing about
 * positioning or its width, so it works docked, inline or inside the popover.
 */
export const InlineConfigurationPopoverPanel = React.forwardRef<
  HTMLDivElement,
  ExpandProps<InlineConfigurationPopoverPanelProps>
>(function InlineConfigurationPopoverPanel(props, propRef) {
  const {
    title,
    description,
    titleBarContent,
    footer,
    children,
    isDraggable = false,
    onClose,
    titleId: titleIdProp,
    descriptionId,
    labels: labelsProp,
    dragProps,
    moveBy,
    withSurface = true,
    className,
    testId = 'cf-ui-inline-configuration-popover-panel',
    onKeyDown,
    ...rest
  } = props;
  const labels = { ...DEFAULT_LABELS, ...labelsProp };
  const generatedId = useId(undefined, 'inline-configuration-popover-title');
  const titleId = titleIdProp ?? generatedId;
  const styles = getInlineConfigurationPopoverPanelStyles();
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
    moveBy?.(direction[0] * step, direction[1] * step);
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      {...rest}
      ref={propRef}
      className={cx(styles.panel, withSurface && styles.surface, className)}
      data-test-id={testId}
      onKeyDown={handleKeyDown}
    >
      <Flex
        alignItems="center"
        gap="spacingXs"
        padding="spacingXs"
        paddingLeft="spacingS"
        className={cx(styles.header, isDraggable && styles.draggable)}
        {...(isDraggable ? dragProps : {})}
      >
        {isDraggable && (
          <DragHandle
            as="button"
            variant="transparent"
            label={labels.move}
            data-drag-handle
            onKeyDown={handleArrowKey}
          />
        )}
        <Flex
          className={styles.titleBar}
          alignItems="baseline"
          flexWrap="wrap"
          gap={`${tokens.spacing2Xs} ${tokens.spacingXs}`}
        >
          <Subheading
            id={titleId}
            as="h2"
            fontSize="fontSizeM"
            lineHeight="lineHeightM"
            marginBottom="none"
            className={styles.title}
          >
            {title}
          </Subheading>
          {titleBarContent}
          {description && (
            <Caption id={descriptionId} as="div" fontColor="gray500">
              {description}
            </Caption>
          )}
        </Flex>
        {onClose && (
          <IconButton
            variant="transparent"
            size="small"
            icon={<XIcon size="small" />}
            aria-label={labels.close}
            onClick={onClose}
          />
        )}
      </Flex>
      <Flex
        flexDirection="column"
        gap="spacingS"
        padding="spacingM"
        className={styles.body}
      >
        {children}
      </Flex>
      {footer && (
        <Flex
          gap="spacingXs"
          padding="spacingXs"
          justifyContent="space-between"
          className={styles.footer}
        >
          {footer}
        </Flex>
      )}
    </div>
  );
});

InlineConfigurationPopoverPanel.displayName = 'InlineConfigurationPopoverPanel';
