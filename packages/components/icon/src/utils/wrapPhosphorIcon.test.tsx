import { describe, expect, it } from 'vitest';
import React from 'react';
import { render } from '@testing-library/react';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';

import { wrapPhosphorIcon } from './wrapPhosphorIcon.js';

const FakePhosphorIcon = ((props: Record<string, unknown>) => {
  const { color, size, weight, ...rest } = props;
  return (
    <svg
      {...rest}
      data-color={color as string}
      data-size={size as number}
      data-weight={weight as string}
    >
      <path d="M0 0h24v24H0z" />
    </svg>
  );
}) as unknown as PhosphorIcon;

const WrappedIcon = wrapPhosphorIcon(FakePhosphorIcon);

describe('wrapPhosphorIcon', () => {
  it('keeps the same svg node when it re-renders with identical props', () => {
    const { getByTestId, rerender } = render(<WrappedIcon />);
    const svgBefore = getByTestId('cf-ui-icon');
    const pathBefore = svgBefore.querySelector('path');

    rerender(<WrappedIcon />);

    expect(getByTestId('cf-ui-icon')).toBe(svgBefore);
    expect(svgBefore.isConnected).toBe(true);
    expect(pathBefore?.isConnected).toBe(true);
  });

  it('keeps the same svg node and updates it when color and size change', () => {
    const { getByTestId, rerender } = render(<WrappedIcon />);
    const svgBefore = getByTestId('cf-ui-icon');

    rerender(<WrappedIcon color="red" size="small" />);

    const svgAfter = getByTestId('cf-ui-icon');
    expect(svgAfter).toBe(svgBefore);
    expect(svgAfter.getAttribute('data-color')).toBe('red');
    expect(svgAfter.getAttribute('data-size')).toBe('16px');
  });

  it('passes the default color and size to the Phosphor icon', () => {
    const { getByTestId } = render(<WrappedIcon />);
    const svg = getByTestId('cf-ui-icon');

    expect(svg.getAttribute('data-color')).toBe('currentColor');
    expect(svg.getAttribute('data-size')).toBe('20px');
  });

  it('passes weight through to the Phosphor icon', () => {
    const { getByTestId } = render(<WrappedIcon weight="duotone" />);

    expect(getByTestId('cf-ui-icon').getAttribute('data-weight')).toBe(
      'duotone',
    );
  });

  it('does not leak the internal props onto the svg', () => {
    const { getByTestId } = render(<WrappedIcon />);
    const svg = getByTestId('cf-ui-icon');

    expect(svg.hasAttribute('iconcolor')).toBe(false);
    expect(svg.hasAttribute('iconsize')).toBe(false);
  });
});
