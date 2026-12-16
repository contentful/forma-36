import tokens from '@contentful/f36-tokens';
import { css } from '@emotion/css';

export function getModalDisplayHeaderStyles() {
  return {
    root: css({
      position: 'relative',
      paddingTop: tokens.spacingM,
      borderRadius: `${tokens.borderRadiusMedium} ${tokens.borderRadiusMedium} 0 0`,
    }),
    illustration: css({
      display: 'flex',
      paddingLeft: tokens.spacing2Xl,
      paddingRight: tokens.spacing2Xl,
      maxWidth: '100%',
      boxSizing: 'border-box',
      '& > *': { maxWidth: '100%' },
    }),
    title: css({
      textAlign: 'center',
    }),
    subTitle: css({
      margin: 0,
    }),
    headingGroup: css({
      paddingTop: tokens.spacingM,
      paddingLeft: tokens.spacingL,
      paddingRight: tokens.spacingL,
      width: '100%',
    }),
    buttonContainer: css({
      position: 'absolute',
      width: '32px',
      height: tokens.spacingL,
      right: tokens.spacingXs,
      top: tokens.spacingXs,
    }),
  };
}
