import React, { useState } from 'react';
import {
  Button,
  FormControl,
  Select,
  Switch,
} from '@contentful/f36-components';
import { InlineConfigurationPopover } from '@contentful/f36-inline-configuration-popover';

export default function InlineConfigurationPopoverBasicExample() {
  const [order, setOrder] = useState('newest');
  const [isOpen, setIsOpen] = useState(false);
  const [allowOverride, setAllowOverride] = useState(false);

  return (
    <InlineConfigurationPopover
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      placement="bottom-start"
    >
      <InlineConfigurationPopover.Trigger onClick={() => setIsOpen(!isOpen)}>
        Edit Related posts
      </InlineConfigurationPopover.Trigger>
      <InlineConfigurationPopover.Content
        isDraggable
        title="Related posts"
        description="Query, optional"
        footer={
          <Button
            size="small"
            variant="transparent"
            onClick={() => setOrder('newest')}
          >
            Reset
          </Button>
        }
      >
        <FormControl marginBottom="none">
          <FormControl.Label>Order</FormControl.Label>
          <Select
            value={order}
            onChange={(event) => setOrder(event.target.value)}
          >
            <Select.Option value="newest">Newest first</Select.Option>
            <Select.Option value="oldest">Oldest first</Select.Option>
          </Select>
        </FormControl>
        <Switch
          isChecked={allowOverride}
          onChange={(event) => setAllowOverride(event.target.checked)}
        >
          Let your app override these values
        </Switch>
      </InlineConfigurationPopover.Content>
    </InlineConfigurationPopover>
  );
}
