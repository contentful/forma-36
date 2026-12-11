import React, { useState } from 'react';
import { css } from '@emotion/css';
import tokens from '@contentful/f36-tokens';
import { Badge, Button, Multiselect, Text } from '@contentful/f36-components';
import { ArrowCounterClockwiseIcon, VariableIcon } from '@contentful/f36-icons';
import { InlineConfigurationPopover } from '@contentful/f36-inline-configuration-popover';

const rowStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: tokens.spacingXs,
  width: 320,
  padding: tokens.spacingS,
  border: `1px solid ${tokens.colorElementMid}`,
  borderRadius: tokens.borderRadiusMedium,
});

const tags = ['Travel', 'Food', 'Wellness', 'Culture'];

export default function InlineConfigurationPopoverBasicExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);

  const toggle = (event) => {
    const { checked, value } = event.target;
    setSelected(
      checked ? [...selected, value] : selected.filter((tag) => tag !== value),
    );
  };

  return (
    <InlineConfigurationPopover
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      placement="right-start"
    >
      <InlineConfigurationPopover.Anchor>
        <div className={rowStyles}>
          <Text>Tags: {selected.length ? selected.join(', ') : 'not set'}</Text>
          <InlineConfigurationPopover.TriggerButton
            onClick={() => setIsOpen(!isOpen)}
          >
            Edit Tags
          </InlineConfigurationPopover.TriggerButton>
        </div>
      </InlineConfigurationPopover.Anchor>
      <InlineConfigurationPopover.Content
        isDraggable
        title={
          <Badge variant="featured" size="small" startIcon={<VariableIcon />}>
            Tags
          </Badge>
        }
        description="Reference, optional"
        footer={
          <Button
            size="small"
            variant="transparent"
            startIcon={<ArrowCounterClockwiseIcon />}
            onClick={() => setSelected([])}
          >
            Reset
          </Button>
        }
      >
        <Multiselect currentSelection={selected}>
          {tags.map((tag) => (
            <Multiselect.Option
              key={tag}
              itemId={`tag-${tag}`}
              value={tag}
              label={tag}
              onSelectItem={toggle}
              isChecked={selected.includes(tag)}
            />
          ))}
        </Multiselect>
      </InlineConfigurationPopover.Content>
    </InlineConfigurationPopover>
  );
}
