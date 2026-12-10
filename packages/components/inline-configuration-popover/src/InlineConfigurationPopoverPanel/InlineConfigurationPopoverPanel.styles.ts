import { css } from '@emotion/css';
import tokens from '@contentful/f36-tokens';

const PANEL_WIDTH = 360;
const PANEL_MAX_HEIGHT = '70vh';
const DIVIDER = `1px solid ${tokens.colorElementLight}`;

export const getInlineConfigurationPopoverPanelStyles = () => ({
  panel: css({
    display: 'flex',
    flexDirection: 'column',
    width: PANEL_WIDTH,
    maxWidth: `calc(100vw - ${tokens.spacingL})`,
    maxHeight: PANEL_MAX_HEIGHT,
    background: tokens.colorWhite,
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: tokens.boxShadowDefault,
  }),
  header: css({
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingXs,
    padding: `${tokens.spacingXs} ${tokens.spacingXs} ${tokens.spacingXs} ${tokens.spacingS}`,
    borderBottom: DIVIDER,
  }),
  titleBar: css({
    flex: 1,
    minWidth: 0,
  }),
  handle: css({
    display: 'flex',
    padding: 0,
    border: 'none',
    borderRadius: tokens.borderRadiusSmall,
    background: 'none',
    color: tokens.gray600,
    cursor: 'grab',
    '&:focus-visible': { outline: 'none', boxShadow: tokens.glowPrimary },
  }),
  draggable: css({ cursor: 'grab', touchAction: 'none' }),
  title: css({
    margin: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: tokens.fontSizeM,
    fontWeight: tokens.fontWeightDemiBold,
    lineHeight: tokens.lineHeightM,
  }),
  description: css({
    color: tokens.gray500,
    fontSize: tokens.fontSizeS,
  }),
  body: css({
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingS,
    minHeight: 0,
    padding: tokens.spacingM,
    overflowY: 'auto',
  }),
  footer: css({
    display: 'flex',
    gap: tokens.spacingXs,
    padding: `${tokens.spacingXs} ${tokens.spacingS}`,
    borderTop: DIVIDER,
  }),
});
