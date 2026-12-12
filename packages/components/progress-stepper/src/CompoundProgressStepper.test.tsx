import { describe, expect, it } from 'vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { ProgressStepper } from './CompoundProgressStepper';
import { expectNoA11yViolations } from '@/scripts/test/expectNoA11yViolations';

describe('CompoundProgressStepper', function () {
  it('renders basic content when only required props are passed', () => {
    render(
      <ProgressStepper ariaLabel="Basic progress stepper">
        <ProgressStepper.Step />
      </ProgressStepper>,
    );

    const progressStepper = screen.getByTestId(
      'cf-ui-progress-stepper-horizontal-number',
    );
    const stepOne = screen.getByText('1');

    expect(progressStepper).toBeTruthy();
    expect(stepOne).toBeTruthy();
  });

  it('renders the correct amount of children', () => {
    render(
      <ProgressStepper ariaLabel="Basic progress stepper">
        <ProgressStepper.Step />
        <ProgressStepper.Step />
      </ProgressStepper>,
    );

    const steps = document.querySelectorAll('li');

    expect(steps).toHaveLength(2);
  });

  it('renders correct numbers when stepStyle is number', () => {
    render(
      <ProgressStepper ariaLabel="Basic progress stepper" activeStep={1}>
        <ProgressStepper.Step />
        <ProgressStepper.Step />
        <ProgressStepper.Step />
      </ProgressStepper>,
    );

    const stepOne = screen.getByText('1');
    const stepTwo = screen.getByText('2');
    const stepThree = screen.getByText('3');
    const stepFour = screen.queryByText('4');

    expect(stepOne).toBeTruthy();
    expect(stepTwo).toBeTruthy();
    expect(stepThree).toBeTruthy();
    expect(stepFour).toBeFalsy();
  });

  it('renders icons for each step when stepStyle is icon', () => {
    render(
      <ProgressStepper
        ariaLabel="Basic progress stepper"
        stepStyle="icon"
        activeStep={1}
      >
        <ProgressStepper.Step state="complete" />
        <ProgressStepper.Step state="error" />
        <ProgressStepper.Step state="warning" />
      </ProgressStepper>,
    );

    const icons = screen.getAllByTestId('cf-ui-icon');

    expect(icons).toHaveLength(3);
  });

  it('has no a11y issues', async () => {
    const { container } = render(
      <ProgressStepper ariaLabel="Basic progress stepper" activeStep={1}>
        <ProgressStepper.Step />
        <ProgressStepper.Step />
        <ProgressStepper.Step />
      </ProgressStepper>,
    );
    await expectNoA11yViolations(container);
  });

  it('renders clickable steps', () => {
    render(
      <ProgressStepper
        ariaLabel="Clickable progress stepper"
        onClick={() => {}}
        activeStep={1}
      >
        <ProgressStepper.Step state="complete" />
        <ProgressStepper.Step state="error" />
        <ProgressStepper.Step state="warning" />
      </ProgressStepper>,
    );

    const links = screen.queryAllByRole('button');

    expect(links).toHaveLength(3);
  });

  it('renders only a set of steps as clickable', () => {
    render(
      <ProgressStepper ariaLabel="Clickable progress stepper" activeStep={1}>
        <ProgressStepper.Step state="complete" onClick={() => {}} />
        <ProgressStepper.Step state="error" />
        <ProgressStepper.Step state="warning" />
      </ProgressStepper>,
    );

    const links = screen.queryAllByRole('button');

    expect(links).toHaveLength(1);
  });

  describe('edgeAlignment', () => {
    const renderStepper = (
      props: Partial<React.ComponentProps<typeof ProgressStepper>> = {},
    ) =>
      render(
        <ProgressStepper
          ariaLabel="Flush progress stepper"
          activeStep={1}
          {...props}
        >
          <ProgressStepper.Step state="complete" labelText="First" />
          <ProgressStepper.Step state="active" labelText="Second" />
          <ProgressStepper.Step labelText="Third" />
        </ProgressStepper>,
      );

    it('keeps the inset horizontal layout by default', () => {
      renderStepper();

      const list = screen.getByRole('list');
      const [firstStep, , lastStep] = screen.getAllByRole('listitem');

      expect(list).toHaveStyle({ display: 'grid' });
      expect(firstStep).toHaveStyle({ gridTemplateColumns: '1fr 24px 1fr' });
      expect(lastStep).toHaveStyle({ gridTemplateColumns: '1fr 24px 1fr' });
    });

    it('keeps the inset horizontal layout when set to inset', () => {
      renderStepper({ edgeAlignment: 'inset' });

      const list = screen.getByRole('list');
      const [firstStep] = screen.getAllByRole('listitem');

      expect(list).toHaveStyle({ display: 'grid' });
      expect(firstStep).toHaveStyle({ gridTemplateColumns: '1fr 24px 1fr' });
    });

    it('aligns the first and last circles with the container edges', () => {
      renderStepper({ edgeAlignment: 'flush' });

      const list = screen.getByRole('list');
      const [firstStep, middleStep, lastStep] = screen.getAllByRole('listitem');

      expect(list).toHaveStyle({ display: 'flex' });
      expect(firstStep).toHaveStyle({
        gridTemplateColumns: '0 24px minmax(0, 1fr)',
      });
      expect(middleStep).toHaveStyle({
        gridTemplateColumns: 'minmax(0, 1fr) 24px minmax(0, 1fr)',
      });
      expect(lastStep).toHaveStyle({
        gridTemplateColumns: 'minmax(0, 1fr) 24px 0',
      });
    });

    it('aligns the first label to the start and the last label to the end', () => {
      renderStepper({ edgeAlignment: 'flush' });

      expect(screen.getByText('First')).toHaveStyle({
        justifySelf: 'start',
        textAlign: 'start',
      });
      expect(screen.getByText('Second')).toHaveStyle({ textAlign: 'center' });
      expect(screen.getByText('Third')).toHaveStyle({
        justifySelf: 'end',
        textAlign: 'end',
      });
    });

    it('aligns clickable labels the same way', () => {
      renderStepper({ edgeAlignment: 'flush', onClick: () => {} });

      expect(screen.getByText('First').closest('button')).toHaveStyle({
        justifySelf: 'start',
      });
      expect(screen.getByText('Third').closest('button')).toHaveStyle({
        justifySelf: 'end',
      });
    });

    it('is ignored in the vertical orientation', () => {
      renderStepper({ edgeAlignment: 'flush', orientation: 'vertical' });

      const list = screen.getByRole('list');
      const [firstStep] = screen.getAllByRole('listitem');

      expect(list).toHaveStyle({ display: 'grid' });
      expect(firstStep).toHaveStyle({ gridTemplateColumns: '24px 1fr' });
      expect(screen.getByText('First')).toHaveStyle({ justifySelf: 'start' });
    });

    it('has no a11y issues', async () => {
      const { container } = renderStepper({ edgeAlignment: 'flush' });
      await expectNoA11yViolations(container);
    });
  });
});
