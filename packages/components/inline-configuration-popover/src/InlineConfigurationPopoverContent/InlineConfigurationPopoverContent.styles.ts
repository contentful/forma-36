import { css } from '@emotion/css';
import tokens from '@contentful/f36-tokens';

const PANEL_WIDTH = 360;
const PANEL_MAX_HEIGHT = '70vh';

export const getInlineConfigurationPopoverContentStyles = () => ({
  container: css({
    display: 'flex',
    flexDirection: 'column',
    width: PANEL_WIDTH,
    maxWidth: `calc(100vw - ${tokens.spacingL})`,
    maxHeight: PANEL_MAX_HEIGHT,
  }),
});
