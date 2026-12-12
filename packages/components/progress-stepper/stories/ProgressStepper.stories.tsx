import React from 'react';
import type { StoryObj, Meta } from '@storybook/react-vite';
import { ProgressStepper } from '../src/CompoundProgressStepper';
import { ProgressStepperProps } from '../src';
import tokens from '@contentful/f36-tokens';

export default {
  component: ProgressStepper,
  title: 'Components/ProgressStepper',
} as Meta;

const getContainerStyle = (orientation: ProgressStepperProps['orientation']) =>
  orientation === 'vertical' ? { height: '400px' } : { width: '750px' };

export const Basic: StoryObj<ProgressStepperProps> = {
  render: (args) => {
    const { orientation, ariaLabel, ...otherArgs } = args;
    return (
      <div style={getContainerStyle(orientation)}>
        <ProgressStepper
          stepStyle="number"
          activeStep={2}
          ariaLabel={ariaLabel ? ariaLabel : 'Basic progress stepper'}
          {...otherArgs}
          onClick={undefined}
        >
          <ProgressStepper.Step state="complete" />
          <ProgressStepper.Step state="complete" />
          <ProgressStepper.Step state="active" />
          <ProgressStepper.Step />
          <ProgressStepper.Step />
        </ProgressStepper>
      </div>
    );
  },
};

export const BasicWithLabels: StoryObj<ProgressStepperProps> = {
  render: (args) => {
    return (
      <div style={getContainerStyle(args.orientation)}>
        <ProgressStepper
          stepStyle="number"
          activeStep={2}
          ariaLabel="Progress stepper with labels"
          {...args}
          onClick={undefined}
        >
          <ProgressStepper.Step state="complete" labelText="Label 1" />
          <ProgressStepper.Step state="complete" labelText="Label 2" />
          <ProgressStepper.Step state="active" labelText="Label 3" />
          <ProgressStepper.Step labelText="Label 4" />
          <ProgressStepper.Step labelText="Label 5" />
        </ProgressStepper>
      </div>
    );
  },
};

export const IconStepVariantStates: StoryObj<ProgressStepperProps> = {
  render: (args) => {
    return (
      <div style={getContainerStyle(args.orientation)}>
        <ProgressStepper
          stepStyle="icon"
          activeStep={0}
          ariaLabel="Icon progress stepper"
          {...args}
          onClick={undefined}
        >
          <ProgressStepper.Step state="active" labelText="Active" />
          <ProgressStepper.Step state="complete" labelText="Complete" />
          <ProgressStepper.Step labelText="Incomplete" />
          <ProgressStepper.Step state="disabled" labelText="Disabled" />
          <ProgressStepper.Step state="error" labelText="Error" />
          <ProgressStepper.Step state="warning" labelText="Warning" />
        </ProgressStepper>
      </div>
    );
  },
};

export const NumberStepVariantStates: StoryObj<ProgressStepperProps> = {
  render: (args) => {
    return (
      <div style={getContainerStyle(args.orientation)}>
        <ProgressStepper
          stepStyle="number"
          activeStep={0}
          ariaLabel="Number progress stepper"
          {...args}
          onClick={undefined}
        >
          <ProgressStepper.Step state="active" labelText="Active" />
          <ProgressStepper.Step state="complete" labelText="Complete" />
          <ProgressStepper.Step labelText="Incomplete" />
          <ProgressStepper.Step state="disabled" labelText="Disabled" />
          <ProgressStepper.Step state="error" labelText="Error" />
          <ProgressStepper.Step state="warning" labelText="Warning" />
        </ProgressStepper>
      </div>
    );
  },
};

export const ClickableStep: StoryObj<ProgressStepperProps> = {
  render: (args) => {
    return (
      <div style={getContainerStyle(args.orientation)}>
        <ProgressStepper
          stepStyle="number"
          activeStep={0}
          ariaLabel="Clickable progress stepper"
          onClick={() => {}}
          {...args}
        >
          <ProgressStepper.Step state="active" labelText="Active" />
          <ProgressStepper.Step state="complete" labelText="Complete" />
          <ProgressStepper.Step labelText="Incomplete" />
          <ProgressStepper.Step state="disabled" labelText="Disabled" />
          <ProgressStepper.Step state="error" labelText="Error" />
          <ProgressStepper.Step state="warning" labelText="Warning" />
        </ProgressStepper>
      </div>
    );
  },
};

// Fills the canvas up to 750px, so the layout can be checked at narrow widths
// by resizing the viewport. The outline marks the container edges. The stories
// use the padded layout because the centered one shrink-wraps the container.
const getFlushContainerStyle = (
  orientation: ProgressStepperProps['orientation'],
) =>
  orientation === 'vertical'
    ? getContainerStyle(orientation)
    : {
        width: '100%',
        maxWidth: '750px',
        outline: `1px dashed ${tokens.gray400}`,
      };

export const FlushEdges: StoryObj<ProgressStepperProps> = {
  args: {
    edgeAlignment: 'flush',
  },
  parameters: {
    layout: 'padded',
  },
  render: (args) => {
    return (
      <div style={getFlushContainerStyle(args.orientation)}>
        <ProgressStepper
          stepStyle="icon"
          activeStep={2}
          ariaLabel="Flush progress stepper"
          {...args}
          onClick={undefined}
        >
          <ProgressStepper.Step state="complete" />
          <ProgressStepper.Step state="complete" />
          <ProgressStepper.Step state="active" />
          <ProgressStepper.Step />
          <ProgressStepper.Step />
        </ProgressStepper>
      </div>
    );
  },
};

export const FlushEdgesWithLabels: StoryObj<ProgressStepperProps> = {
  args: {
    edgeAlignment: 'flush',
  },
  parameters: {
    layout: 'padded',
  },
  render: (args) => {
    return (
      <div style={getFlushContainerStyle(args.orientation)}>
        <ProgressStepper
          stepStyle="number"
          activeStep={2}
          ariaLabel="Flush progress stepper with labels"
          {...args}
          onClick={undefined}
        >
          <ProgressStepper.Step
            state="complete"
            labelText="Configure audience"
          />
          <ProgressStepper.Step state="complete" labelText="Label 2" />
          <ProgressStepper.Step state="active" labelText="Label 3" />
          <ProgressStepper.Step labelText="Label 4" />
          <ProgressStepper.Step labelText="Review and publish" />
        </ProgressStepper>
      </div>
    );
  },
};
