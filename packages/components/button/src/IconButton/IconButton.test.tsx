import { describe, expect, it, vi } from 'vitest';
import React, { createRef } from 'react';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { EyeIcon } from '@contentful/f36-icons';
import { expectNoA11yViolations } from '@/scripts/test/expectNoA11yViolations';
import { remToPx } from '@/scripts/test/remToPx';
import tokens from '@contentful/f36-tokens';
import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('renders with provided icon and accessible name', () => {
    render(
      <IconButton
        aria-label="Show password"
        icon={<EyeIcon testId="eye-icon" />}
      />,
    );
    expect(
      screen.getByRole('button', { name: /show password/i }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('eye-icon')).toBeInTheDocument();
  });

  it('calls onClick handler', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <IconButton
        aria-label="Toggle"
        icon={<EyeIcon />}
        onClick={handleClick}
        testId="icon-btn"
      />,
    );
    await user.click(screen.getByTestId('icon-btn'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <IconButton
        aria-label="Toggle"
        icon={<EyeIcon />}
        onClick={handleClick}
        isDisabled
      />,
    );
    await user.click(screen.getByRole('button', { name: /toggle/i }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('renders the tiny size', () => {
    render(
      <IconButton
        aria-label="Toggle"
        icon={<EyeIcon />}
        size="tiny"
        testId="tiny-icon-btn"
      />,
    );
    expect(screen.getByTestId('tiny-icon-btn')).toHaveStyle({
      minHeight: remToPx(tokens.spacingL),
      minWidth: remToPx(tokens.spacingL),
      padding: remToPx(tokens.spacing2Xs),
    });
  });

  it('forwards ref to the underlying button element', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<IconButton aria-label="Focusable" icon={<EyeIcon />} ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('exposes testId prop', () => {
    render(
      <IconButton
        aria-label="Has test id"
        icon={<EyeIcon />}
        testId="my-icon-btn"
      />,
    );
    expect(screen.getByTestId('my-icon-btn')).toBeInTheDocument();
  });

  it('is accessible (axe)', async () => {
    const { container } = render(
      <IconButton aria-label="Accessible" icon={<EyeIcon />} />,
    );
    await expectNoA11yViolations(container);
  });

  it('is accessible in the tiny size (axe)', async () => {
    const { container } = render(
      <IconButton aria-label="Accessible" icon={<EyeIcon />} size="tiny" />,
    );
    await expectNoA11yViolations(container);
  });

  it('warns (or fails) if aria-label missing (intentional negative)', () => {
    // If your component internally enforces aria-label you can skip or adapt this.
    // Here we assert no accessible name => role still present but NOT recommended.
    // @ts-expect-error intentional: missing aria-label to test accessibility enforcement
    render(<IconButton icon={<EyeIcon />} testId="no-label" />);
    const btn = screen.getByTestId('no-label');
    // Accessible name should be empty string
    expect(btn).toHaveAccessibleName('');
  });

  it('keeps the icon svg mounted when the tooltip opens', async () => {
    // If the pressed node is replaced between mousedown and mouseup the
    // browser never dispatches `click`, so the first click would be lost.
    const user = userEvent.setup();
    render(
      <IconButton
        aria-label="Close preview"
        icon={<EyeIcon testId="eye-icon" />}
        withTooltip
        tooltipProps={{ content: 'Close preview', showDelay: 0 }}
      />,
    );
    const iconBefore = screen.getByTestId('eye-icon');

    await user.hover(screen.getByRole('button', { name: /close preview/i }));
    expect(await screen.findByRole('tooltip')).toBeInTheDocument();

    expect(screen.getByTestId('eye-icon')).toBe(iconBefore);
    expect(iconBefore.isConnected).toBe(true);
  });

  // TODO: Implement tooltip behavior tests:
  // - Tooltip appears on hover and focus
  // - Tooltip hides on mouse leave and blur
  // - Accessible name / aria-describedby linkage
  // - No tooltip rendered when disabled
  it.todo('tooltip behavior (hover, focus, accessibility)');
});
