import { css } from '@emotion/css';
import tokens from '@contentful/f36-tokens';

export const styles = {
  content: css({
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  }),
  controls: css({
    paddingTop: tokens.spacingS,
  }),
};
