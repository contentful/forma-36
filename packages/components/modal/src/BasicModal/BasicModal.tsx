import React from 'react';
import { warnDeprecated } from '@contentful/f36-core';

import { Modal, type ModalProps } from '../Modal';
import { ModalHeader, type ModalHeaderProps } from '../ModalHeader/ModalHeader';

type BasicModalHeaderProps = Partial<
  Omit<ModalHeaderProps, 'title' | 'subtitle'>
>;

export interface BasicModalProps extends Omit<
  ModalProps,
  'header' | 'title' | 'subtitle' | 'modalHeaderProps'
> {
  /**
   * Modal title that is used in header. For a modal without a title use `Modal`.
   */
  title: string;
  /**
   * Modal subtitle that is used in header
   */
  subtitle?: string;
  /**
   * Optional props passed to the `Modal.Header`
   */
  modalHeaderProps?: BasicModalHeaderProps;
  /**
   * Optional props passed to the `Modal.Header`
   * @deprecated Use `modalHeaderProps` instead. Will be removed in v7.
   */
  headerProps?: BasicModalHeaderProps;
}

export const BasicModal = ({
  title,
  subtitle,
  modalHeaderProps,
  headerProps,
  ...otherProps
}: BasicModalProps) => {
  if (headerProps !== undefined) {
    warnDeprecated({
      component: 'BasicModal',
      prop: 'headerProps',
      hint: 'Use `modalHeaderProps` instead.',
    });
  }

  return (
    <Modal
      {...otherProps}
      header={
        <ModalHeader
          title={title}
          subtitle={subtitle}
          {...headerProps}
          {...modalHeaderProps}
        />
      }
    />
  );
};

BasicModal.displayName = 'BasicModal';
