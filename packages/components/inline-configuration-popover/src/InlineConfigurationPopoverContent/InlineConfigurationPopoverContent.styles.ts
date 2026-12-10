import { css } from '@emotion/css';

export const getInlineConfigurationPopoverContentStyles = () => ({
  container: css({
    background: 'none',
    '&, &:focus, &:focus:not(:focus-visible)': { boxShadow: 'none' },
  }),
});
