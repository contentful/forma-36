import * as React from 'react';
import ReactModal from 'react-modal';

import {
  Box,
  type CommonProps,
  type ExpandProps,
  warnDeprecated,
} from '@contentful/f36-core';

import { ModalContextProvider, type ModalIds } from './ModalContext';
import {
  ModalHeader,
  ModalHeaderBase,
  type ModalHeaderProps,
} from './ModalHeader/ModalHeader';
import {
  ModalDisplayHeader,
  type ModalDisplayHeaderProps,
} from './ModalDisplayHeader/ModalDisplayHeader';
import { ModalContent, ModalContentProps } from './ModalContent/ModalContent';
import {
  ModalControls,
  type ModalControlsProps,
} from './ModalControls/ModalControls';
import { getModalStyles } from './Modal.styles';
import type { ModalSizeType, ModalPositionType } from './types';

const MIGRATION_GUIDE =
  'https://github.com/contentful/forma-36/blob/main/packages/components/modal/MIGRATION.md';

const ModalSizesMapper: { [key in ModalSizeType]: string } = {
  medium: '520px',
  small: '400px',
  large: '700px',
  fullWidth: '100vw',
  zen: '100vw',
  fullscreen: '100vw',
};

export interface ModalProps extends CommonProps {
  /**
   * When true, the dialog is shown.
   */
  isShown: boolean;

  /**
   * Function that will be run when the modal is requested to be closed, prior to actually closing.
   */
  onClose: ReactModal.Props['onRequestClose'];

  /**
   * Function that will be run after the modal has opened.
   */
  onAfterOpen?: ReactModal.Props['onAfterOpen'];

  /**
   * Additional aria attributes
   */
  aria?: ReactModal.Props['aria'] & { label?: string };

  /**
   * Boolean indicating if clicking the overlay should close the overlay.
   * @default true
   */
  shouldCloseOnOverlayClick?: boolean;
  /**
   * Boolean indicating if pressing the esc key should close the overlay.
   * @default true
   */
  shouldCloseOnEscapePress?: boolean;
  /**
   * Disables the header close button
   * @default false
   */
  shouldDisableCloseButton?: boolean;
  /**
   * Indicating if modal is centered or linked to the top
   * @default center
   */
  position?: ModalPositionType;
  /**
   * Top offset if position is 'top'
   * @default 50px
   */
  topOffset?: number | string;
  /**
   * Modal title that is used in header
   * @deprecated Use the `header` slot (`header={<Modal.Header title="…" />}`) or `BasicModal` instead.
   */
  title?: string;
  /**
   * Modal subtitle that is used in header
   * @deprecated Use the `header` slot (`header={<Modal.Header subtitle="…" />}`) or `BasicModal` instead.
   */
  subtitle?: string;
  /**
   * Header slot, takes a `<Modal.Header />` or `<Modal.DisplayHeader />`. Rendered above the content.
   * The header shows a close button wired to `onClose` while the modal is dismissable.
   * Wins over `title`/`subtitle` if both are set.
   */
  header?:
    | React.ReactElement<ModalHeaderProps, typeof ModalHeader>
    | React.ReactElement<ModalDisplayHeaderProps, typeof ModalDisplayHeader>;
  /**
   * Controls slot, takes a `<Modal.Controls />`. Rendered below the content.
   */
  controls?: React.ReactElement<ModalControlsProps, typeof ModalControls>;
  /**
   * Accessible label of the header close button.
   * `aria.closeIconLabel` on `Modal.Header` takes precedence.
   * @default Close
   */
  closeIconLabel?: string;
  /**
   * Size of the modal window
   * @default medium
   */
  size?: ModalSizeType | string | number;
  /**
   * Are modals higher than viewport allowed
   * @default false
   */
  allowHeightOverflow?: boolean;

  /**
   * Optional props to override overlay behaviour
   */
  overlayProps?: Pick<CommonProps, 'className' | 'style'>;

  /**
   * Optional props to override ModalHeader behaviour
   * @deprecated Use the `header` slot and pass the props to `Modal.Header` directly, or `modalHeaderProps` on `BasicModal`.
   */
  modalHeaderProps?: Partial<ModalHeaderProps>;

  /**
   * Optional props to override ModalContent behaviour
   */
  modalContentProps?: Partial<ModalContentProps>;

  /**
   * Optional property to set initial focus
   */
  initialFocusRef?: React.RefObject<HTMLElement>;

  children: React.ReactNode | RenderModal;
}

type RenderModal = (modalProps: ModalProps) => React.ReactNode;

function focusFirstWithinNode(node: HTMLElement) {
  if (node && node.querySelectorAll) {
    const elements = node.querySelectorAll('input, button');
    if (elements.length > 0) {
      const firstElement = elements[0];
      // @ts-expect-error focus might be missing
      if (typeof firstElement.focus === 'function') {
        // @ts-expect-error focus might be missing
        firstElement.focus();
      }
    }
  }
}

export const Modal = ({
  allowHeightOverflow = false,
  position = 'center',
  shouldCloseOnEscapePress = true,
  shouldCloseOnOverlayClick = true,
  shouldDisableCloseButton = false,
  size = 'medium',
  testId = 'cf-ui-modal',
  topOffset = '50px',
  aria,
  ...otherProps
}: ExpandProps<ModalProps>) => {
  const { header, controls } = otherProps;
  const warnHeaderSlot = (prop: string) =>
    warnDeprecated({
      component: 'Modal',
      prop,
      hint: 'Use the `header` slot with `<Modal.Header />` instead.',
      migrationGuide: MIGRATION_GUIDE,
    });
  if (otherProps.title !== undefined) warnHeaderSlot('title');
  if (otherProps.subtitle !== undefined) warnHeaderSlot('subtitle');
  if (otherProps.modalHeaderProps !== undefined) {
    warnHeaderSlot('modalHeaderProps');
  }
  if (process.env.NODE_ENV !== 'production') {
    if (
      header &&
      header.type !== ModalHeader &&
      header.type !== ModalDisplayHeader
    ) {
      // eslint-disable-next-line no-console
      console.warn(
        '[Modal] `header` only accepts <Modal.Header /> or <Modal.DisplayHeader />.',
      );
    }
    if (controls && controls.type !== ModalControls) {
      // eslint-disable-next-line no-console
      console.warn('[Modal] `controls` only accepts <Modal.Controls />.');
    }
  }

  const contentRef = React.useRef<HTMLDivElement>(null);
  const [titleIds, setTitleIds] = React.useState<ModalIds>({});

  // stable on purpose: ModalHeader re-registers its ids whenever this changes
  const registerTitleIds = React.useCallback((newIds: ModalIds) => {
    setTitleIds(newIds);
    return () => setTitleIds({});
  }, []);

  const { onClose, closeIconLabel } = otherProps;
  const contextValue = React.useMemo(
    () => ({
      registerTitleIds,
      onClose,
      closeIconLabel,
      shouldDisableCloseButton,
    }),
    [registerTitleIds, onClose, closeIconLabel, shouldDisableCloseButton],
  );

  // explicit aria props win over the ids reported by the header
  const ariaProps: NonNullable<ModalProps['aria']> = {
    ...(aria?.label ? {} : { labelledby: titleIds.titleId }),
    describedby: titleIds.subtitleId,
    ...aria,
  };

  const props = {
    ...otherProps,
    allowHeightOverflow,
    position,
    shouldCloseOnEscapePress,
    shouldCloseOnOverlayClick,
    shouldDisableCloseButton,
    size,
    testId,
    topOffset,
  };

  const styles = getModalStyles({
    position,
    size,
    allowHeightOverflow,
    className: otherProps.className,
    overlayClassName: otherProps.overlayProps?.className,
  });

  const onInitialFocus = () => {
    const contentEl = contentRef.current;
    if (contentEl) {
      const activeEl = document.activeElement;
      const isContentContainsActive =
        contentEl !== activeEl && contentEl.contains(activeEl);

      if (isContentContainsActive) {
        return;
      }
    }

    const initialFocusEl = props.initialFocusRef?.current;
    if (initialFocusEl) {
      initialFocusEl.focus?.();
    } else if (contentEl) {
      focusFirstWithinNode(contentEl);
    }
  };

  const onAfterOpen: ModalProps['onAfterOpen'] = (...args) => {
    if (props.onAfterOpen) {
      props.onAfterOpen(...args);
    }
    onInitialFocus();
  };

  const renderDefault = (children: React.ReactNode) => {
    return (
      <>
        {otherProps.header || (
          <ModalHeaderBase
            title={otherProps.title}
            subtitle={otherProps.subtitle}
            {...otherProps.modalHeaderProps}
          />
        )}
        <ModalContent {...otherProps.modalContentProps}>
          {children}
        </ModalContent>
        {otherProps.controls}
      </>
    );
  };

  return (
    <ModalContextProvider value={contextValue}>
      <ReactModal
        ariaHideApp={false}
        aria={ariaProps}
        onRequestClose={props.onClose}
        isOpen={otherProps.isShown}
        onAfterOpen={onAfterOpen}
        shouldCloseOnEsc={props.shouldCloseOnEscapePress}
        shouldCloseOnOverlayClick={props.shouldCloseOnOverlayClick}
        shouldFocusAfterRender
        shouldReturnFocusAfterClose
        portalClassName={styles.portal}
        style={{
          content: {
            top: position === 'center' ? 0 : topOffset,
          },
          overlay: otherProps.overlayProps?.style,
        }}
        className={{
          base: styles.base.root,
          afterOpen: styles.base.afterOpen,
          beforeClose: styles.base.beforeClose,
        }}
        overlayClassName={{
          base: styles.modalOverlay.root,
          afterOpen: styles.modalOverlay.afterOpen,
          beforeClose: styles.modalOverlay.beforeClose,
        }}
        closeTimeoutMS={200}
        contentRef={(ref) => {
          contentRef.current = ref;
        }}
      >
        <Box
          testId={testId}
          style={{
            width: ModalSizesMapper[size] || size,
          }}
          className={styles.modal}
          data-modal-root
        >
          {typeof otherProps.children === 'function' ? (
            <>
              {otherProps.header}
              {otherProps.children(props)}
              {otherProps.controls}
            </>
          ) : (
            renderDefault(otherProps.children)
          )}
        </Box>
      </ReactModal>
    </ModalContextProvider>
  );
};

Modal.displayName = 'Modal';
