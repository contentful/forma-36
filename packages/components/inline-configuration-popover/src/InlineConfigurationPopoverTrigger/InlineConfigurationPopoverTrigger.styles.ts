import { css } from '@emotion/css';
import tokens from '@contentful/f36-tokens';

export const getInlineConfigurationPopoverTriggerStyles = () => ({
  trigger: css({
    background: 'none',
    borderColor: 'transparent',
    boxShadow: 'none',
    '&:not(:disabled):hover': { background: tokens.gray100 },
    '&[data-state="on"], &[data-state="on"]:hover': {
      background: tokens.blue100,
    },
  }),
});
