import React, { useState } from 'react';
import { css } from '@emotion/css';
import tokens from '@contentful/f36-tokens';
import {
  FormControl,
  Stack,
  Text,
  TextInput,
} from '@contentful/f36-components';
import { InlineConfigurationPopover } from '@contentful/f36-inline-configuration-popover';

const rowStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: tokens.spacingXs,
  padding: tokens.spacingS,
  border: `1px solid ${tokens.colorElementMid}`,
  borderRadius: tokens.borderRadiusMedium,
});

export default function InlineConfigurationPopoverListExample() {
  const [openKey, setOpenKey] = useState(null);
  const [values, setValues] = useState({});
  const parameters = ['Title', 'Limit', 'Order'];

  return (
    <Stack flexDirection="column" alignItems="stretch" spacing="spacingXs">
      {parameters.map((name) => (
        <InlineConfigurationPopover
          key={name}
          isOpen={openKey === name}
          onClose={() => setOpenKey(null)}
          placement="right-start"
          offset={16}
        >
          <InlineConfigurationPopover.Anchor>
            <div className={rowStyles}>
              <Text>
                {name}: {values[name] ?? 'not set'}
              </Text>
              <InlineConfigurationPopover.Trigger
                size="tiny"
                onClick={() => setOpenKey(openKey === name ? null : name)}
              >
                Edit {name}
              </InlineConfigurationPopover.Trigger>
            </div>
          </InlineConfigurationPopover.Anchor>
          <InlineConfigurationPopover.Content title={name}>
            <FormControl marginBottom="none">
              <FormControl.Label>Value</FormControl.Label>
              <TextInput
                size="small"
                value={values[name] ?? ''}
                onChange={(event) =>
                  setValues({ ...values, [name]: event.target.value })
                }
              />
            </FormControl>
          </InlineConfigurationPopover.Content>
        </InlineConfigurationPopover>
      ))}
    </Stack>
  );
}
