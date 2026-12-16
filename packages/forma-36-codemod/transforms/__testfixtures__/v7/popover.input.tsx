import React from 'react';
import { Box, Button, Icon, IconButton, Paragraph, Popover } from '@contentful/f36-components';
import * as icons from '@contentful/f36-icons';

export function PopoverWithTextButtonTrigger(isOpen, setIsOpen) {
  return (
    <Popover
      renderOnlyWhenOpen={false}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
    >
      <Popover.Trigger>
        <Button onClick={() => setIsOpen(!isOpen)}>
          Toggle
        </Button>
      </Popover.Trigger>

      <Popover.Content>
        <Box padding="spacingM">
          <Paragraph>This is the content.</Paragraph>
          <Button>Some action</Button>
        </Box>
      </Popover.Content>
    </Popover>
  );
}

export function PopoverWithIconButtonTriggerAndTooltip(isOpen, setIsOpen) {
  return (
    <Popover
      renderOnlyWhenOpen={false}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
    >
      <Popover.Trigger>
        <IconButton
          aria-label="Toggle"
          variant="secondary"
          icon={<Icon as={icons.DotsThreeIcon} />}
          onClick={() => setIsOpen(!isOpen)}
          withTooltip
          tooltipProps={{ content: 'I am a Tooltip 🙌', isVisible: true }}
        />
      </Popover.Trigger>
      <Popover.Content>
        <Box padding="spacingM">
          <Paragraph>This is the content.</Paragraph>
          <Button>Some action</Button>
        </Box>
      </Popover.Content>
    </Popover>
  );
}
