import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, Button, Select } from '@contentful/f36-components';
import { InlineConfigurationPopover } from '../src';
import type { InlineConfigurationPopoverContentProps } from '../src';
import BasicExample from '../examples/InlineConfigurationPopoverBasicExample';

const meta = {
  title: 'Components/InlineConfigurationPopover',
  component: InlineConfigurationPopover,
  parameters: {
    propTypes: [
      InlineConfigurationPopover['__docgenInfo'],
      InlineConfigurationPopover.TriggerButton['__docgenInfo'],
      InlineConfigurationPopover.Anchor['__docgenInfo'],
      InlineConfigurationPopover.Content['__docgenInfo'],
    ],
  },
  argTypes: {
    placement: {
      control: { type: 'select' },
      options: [
        'top-start',
        'top',
        'top-end',
        'right-start',
        'right',
        'right-end',
        'bottom-start',
        'bottom',
        'bottom-end',
        'left-start',
        'left',
        'left-end',
      ],
    },
    isOpen: { control: { type: 'boolean' } },
    usePortal: { control: { type: 'boolean' } },
  },
} satisfies Meta<typeof InlineConfigurationPopover>;

export default meta;

type Story = StoryObj<typeof InlineConfigurationPopover>;

export const Basic: Story = { render: () => <BasicExample /> };

function Variant(props: Partial<InlineConfigurationPopoverContentProps>) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div style={{ width: 600, minHeight: 320 }}>
      <InlineConfigurationPopover
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        placement="right-start"
      >
        <InlineConfigurationPopover.TriggerButton
          onClick={() => setIsOpen(!isOpen)}
        >
          Edit Blog post
        </InlineConfigurationPopover.TriggerButton>
        <InlineConfigurationPopover.Content
          title="Blog post"
          description="Reference, required"
          {...props}
        >
          <Select aria-label="Content type" defaultValue="post">
            <Select.Option value="post">Blog post</Select.Option>
            <Select.Option value="page">Landing page</Select.Option>
          </Select>
        </InlineConfigurationPopover.Content>
      </InlineConfigurationPopover>
    </div>
  );
}

export const NotDraggable: Story = {
  render: () => <Variant isDraggable={false} />,
};

export const WithTitleBarContent: Story = {
  render: () => <Variant titleBarContent={<Badge>In path</Badge>} />,
};

export const WithTwoFooterActions: Story = {
  render: () => (
    <Variant
      footer={
        <>
          <Button size="small" variant="transparent">
            Reset
          </Button>
          <Button size="small" variant="transparent">
            Remove from path
          </Button>
        </>
      }
    />
  ),
};
