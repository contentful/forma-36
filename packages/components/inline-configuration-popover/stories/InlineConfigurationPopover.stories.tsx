import type { Meta, StoryObj } from '@storybook/react-vite';
import { InlineConfigurationPopover } from '../src';
import Basic from '../examples/InlineConfigurationPopoverBasicExample';
import List from '../examples/InlineConfigurationPopoverListExample';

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

export const BasicDraggable: Story = { render: () => <Basic /> };

export const ListWithAnchor: Story = { render: () => <List /> };
