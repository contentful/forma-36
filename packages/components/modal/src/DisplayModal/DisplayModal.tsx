import React from 'react';

import { Modal } from '../CompoundModal';
import type { ModalProps } from '../Modal';
import { type ModalDisplayHeaderProps } from '../ModalDisplayHeader/ModalDisplayHeader';
import type { ModalContentProps } from '../ModalContent/ModalContent';
import type { ModalControlsProps } from '../ModalControls/ModalControls';
import { cx } from '@emotion/css';
import { styles } from './DisplayModal.styles';

export type DisplayModalProps = Omit<ModalProps, 'children'> & {
  title: string;
  subtitle?: string;
  illustration?: ModalDisplayHeaderProps['illustration'];
  modalHeaderProps?: Partial<ModalDisplayHeaderProps>;
  modalControlsProps?: Partial<ModalControlsProps>;
  modalContentProps?: Partial<ModalContentProps>;
  controls?: ModalControlsProps['children'];
  children?: React.ReactNode;
};

export const DisplayModal = ({
  illustration,
  title,
  subtitle,
  onClose,
  modalHeaderProps,
  modalContentProps,
  modalControlsProps,
  controls,
  children,
  ...otherProps
}: DisplayModalProps) => {
  return (
    <Modal onClose={onClose} {...otherProps}>
      {() => {
        return (
          <>
            <Modal.DisplayHeader
              title={title}
              subtitle={subtitle}
              illustration={illustration}
              {...modalHeaderProps}
            />
            {children && (
              <Modal.Content
                {...modalContentProps}
                className={cx(modalContentProps?.className, styles.content)}
              >
                {children}
              </Modal.Content>
            )}
            {controls && (
              <Modal.Controls
                justifyContent="center"
                {...modalControlsProps}
                className={cx(modalControlsProps?.className, styles.controls)}
              >
                {controls}
              </Modal.Controls>
            )}
          </>
        );
      }}
    </Modal>
  );
};

DisplayModal.displayName = 'DisplayModal';
