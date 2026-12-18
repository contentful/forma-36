import { css } from '@emotion/css';
import tokens from '@contentful/f36-tokens';

export function getModalContentStyles() {
  return {
    root: css({
      padding: `0 ${tokens.spacingL}`,
      color: tokens.gray700,
      fontSize: tokens.fontSizeM,
      fontFamily: tokens.fontStackPrimary,
      lineHeight: tokens.lineHeightM,
      overflowY: 'auto',
      overflowX: 'auto',
      boxSizing: 'border-box',
    }),
  };
}
