import React, { useState } from 'react';
import type { StoryObj, Meta } from '@storybook/react-vite';
import { action } from 'storybook/actions';
import {
  DisplayModal,
  type DisplayModalProps,
} from '../src/DisplayModal/DisplayModal';
import { Button } from '@contentful/f36-button';

import illustration from './informative-ct-modal.svg';
import oversizedIllustration from './oversized-illustration.svg';
import { TextLink } from '@contentful/f36-text-link';

export default {
  title: 'Components/Modal/DisplayModal',
  component: DisplayModal,
  parameters: {
    propTypes: [DisplayModal['__docgenInfo']],
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1200px', height: '800px' }}>{Story()}</div>
    ),
  ],
  argTypes: {
    children: { control: { disable: true } },
    className: { control: { disable: true } },
    testId: { control: { disable: true } },
  },
} as Meta;

function SimpleDemo(props: DisplayModalProps) {
  const [isShown, setShown] = useState(true);
  return (
    <div>
      <Button variant="negative" onClick={() => setShown(true)}>
        Show Display Modal
      </Button>
      <DisplayModal
        illustration={
          <img src={illustration} alt="Content type visualisation" />
        }
        title="Setup your first content type"
        subtitle="It's easy"
        controls={
          <Button variant="positive" onClick={() => action('create')()}>
            Create
          </Button>
        }
        {...props}
        isShown={isShown}
        onClose={() => {
          setShown(false);
          action('onClose')();
        }}
      >
        This is some explanation text&nbsp;
        <TextLink> you can read more here ...</TextLink>
      </DisplayModal>
    </div>
  );
}

export const Basic: StoryObj<DisplayModalProps> = {
  render: (props) => {
    return <SimpleDemo {...props} />;
  },
};

export const OversizedIllustration: StoryObj<DisplayModalProps> = {
  render: (props) => {
    return (
      <SimpleDemo
        illustration={
          <img src={oversizedIllustration} alt="Oversized illustration" />
        }
        {...props}
      />
    );
  },
};

export const LongTitle: StoryObj<DisplayModalProps> = {
  render: (props) => {
    return (
      <SimpleDemo
        title="It seems you want to downgrade your space licenses. Why would you like to downgrade?"
        {...props}
      />
    );
  },
};

function WithoutChildrenDemo(props: DisplayModalProps) {
  const [isShown, setShown] = useState(true);
  return (
    <DisplayModal
      illustration={<img src={illustration} alt="Content type visualisation" />}
      title="Setup your first content type"
      subtitle="It's easy"
      controls={
        <Button variant="positive" onClick={() => action('create')()}>
          Create
        </Button>
      }
      {...props}
      isShown={isShown}
      onClose={() => {
        setShown(false);
        action('onClose')();
      }}
    />
  );
}

export const WithoutChildren: StoryObj<DisplayModalProps> = {
  render: (props) => <WithoutChildrenDemo {...props} />,
};

function OnlyTitleDemo(props: DisplayModalProps) {
  const [isShown, setShown] = useState(true);
  return (
    <DisplayModal
      illustration={<img src={illustration} alt="Content type visualisation" />}
      title="Setup your first content type"
      subtitle="It's easy"
      {...props}
      isShown={isShown}
      onClose={() => {
        setShown(false);
        action('onClose')();
      }}
    />
  );
}

export const OnlyTitle: StoryObj<DisplayModalProps> = {
  render: (props) => <OnlyTitleDemo {...props} />,
};
