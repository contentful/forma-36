import React from 'react';
import { cx } from '@emotion/css';
import { type CommonProps, type MarginProps } from '@contentful/f36-core';
import { getStyles } from './ProgressStepper.styles';
import type { StepProps } from './Step';

export interface ProgressStepperProps extends CommonProps, MarginProps {
  children: React.ReactNode;
  /**
   * string for additional classNames
   */
  className?: string;
  /**
   * @default horizontal
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * @default number
   */
  stepStyle?: 'number' | 'icon';
  /**
   * @default 0
   */
  activeStep?: number;
  /**
   * How the first and last steps align with the container edges.
   * `inset` keeps space at both ends so centered labels fit. `flush` aligns
   * the first step with the start and the last step with the end of the
   * container. Only applies to the horizontal orientation.
   * @default inset
   */
  edgeAlignment?: 'inset' | 'flush';
  /**
   * Label to be used on aria-label for the nav element
   */
  ariaLabel: string;
  /**
   * Handler when the step is clicked
   */
  onClick?: (stepNumber: number) => void;
}

function ProgressStepperBase(
  props: ProgressStepperProps,
  ref: React.Ref<HTMLDivElement>,
) {
  const {
    children,
    className,
    orientation = 'horizontal',
    stepStyle = 'number',
    activeStep = 0,
    edgeAlignment = 'inset',
    testId,
    ariaLabel,
    onClick = null,
  } = props;
  const styles = getStyles();
  const isHorizontalFlush =
    edgeAlignment === 'flush' && orientation === 'horizontal';
  const horizontalListClassName = isHorizontalFlush
    ? styles.horizontalFlushList
    : styles.horizontalList;
  const hydratedTestId =
    testId || `cf-ui-progress-stepper-${orientation}-${stepStyle}`;

  const renderSteps = () => {
    const stepsToRender = React.Children.map(children, (child, index) => {
      if (!React.isValidElement(child)) {
        return null;
      }
      const { ...childProps }: StepProps = child.props || {};
      return React.cloneElement(child as React.ReactElement<StepProps>, {
        orientation,
        stepStyle,
        activeStep,
        edgeAlignment: isHorizontalFlush ? 'flush' : 'inset',
        key: `steps-rendered-${index}`,
        stepNumber: index,
        onClick,
        ...childProps,
      });
    });
    return stepsToRender;
  };

  return (
    <nav
      className={cx(
        className,
        orientation === 'vertical' && styles.verticalNav,
      )}
      data-test-id={hydratedTestId}
      ref={ref}
      aria-label={ariaLabel}
    >
      <ol
        className={
          orientation === 'horizontal'
            ? horizontalListClassName
            : styles.verticalList(React.Children.toArray(children).length)
        }
      >
        {renderSteps()}
      </ol>
    </nav>
  );
}

ProgressStepperBase.displayName = 'ProgressStepper';

export const ProgressStepper = React.forwardRef(ProgressStepperBase);
