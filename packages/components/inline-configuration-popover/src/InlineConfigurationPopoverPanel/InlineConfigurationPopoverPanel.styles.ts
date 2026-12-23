import { css } from '@emotion/css';
import tokens from '@contentful/f36-tokens';

const DIVIDER = `1px solid ${tokens.colorElementLight}`;

export const getInlineConfigurationPopoverPanelStyles = () => ({
  panel: css({
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
  }),
  surface: css({
    background: tokens.colorWhite,
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: tokens.boxShadowDefault,
  }),
  header: css({ borderBottom: DIVIDER }),
  titleBar: css({
    flex: 1,
    minWidth: 0,
  }),
  title: css({
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    overflowWrap: 'anywhere',
  }),
  draggable: css({ cursor: 'grab', touchAction: 'none' }),
  body: css({
    minHeight: 0,
    overflowY: 'auto',
  }),
  footer: css({ borderTop: DIVIDER }),
});
