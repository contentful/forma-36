import { describe, expect, it } from 'vitest';
import React, { useRef, useState } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Popover } from '@contentful/f36-popover';
import { expectNoA11yViolations } from '@/scripts/test/expectNoA11yViolations';

import { InlineConfigurationPopover, useInlineConfigurationPopover } from '.';
import type { InlineConfigurationPopoverContentProps } from '.';

function CloseFromInside() {
  const { close } = useInlineConfigurationPopover();
  return (
    <button type="button" onClick={close}>
      Reset and close
    </button>
  );
}

function Example(props: {
  content?: Partial<InlineConfigurationPopoverContentProps>;
  fallback?: boolean;
  withField?: boolean;
}) {
  const { content, fallback, withField = true } = props;
  const [open, setOpen] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [nested, setNested] = useState(false);
  const fallbackRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button type="button" onClick={() => setOpen(false)}>
        Outside
      </button>
      <button type="button" onClick={() => setRemoved(true)}>
        Remove opener
      </button>
      <button type="button" ref={fallbackRef}>
        Fallback
      </button>
      <InlineConfigurationPopover
        isOpen={open}
        onClose={() => setOpen(false)}
        fallbackFocusRef={fallback ? fallbackRef : undefined}
      >
        {!removed && (
          <InlineConfigurationPopover.Trigger onClick={() => setOpen(!open)}>
            Edit
          </InlineConfigurationPopover.Trigger>
        )}
        <InlineConfigurationPopover.Content
          title="Blog post"
          description="Reference, required"
          isDraggable
          {...content}
        >
          {withField && <input aria-label="Value" />}
          <Popover isOpen={nested} onClose={() => setNested(false)}>
            <Popover.Trigger>
              <button type="button" onClick={() => setNested(!nested)}>
                Nested
              </button>
            </Popover.Trigger>
            <Popover.Content>
              <button type="button">Inside nested</button>
            </Popover.Content>
          </Popover>
          <CloseFromInside />
        </InlineConfigurationPopover.Content>
      </InlineConfigurationPopover>
    </>
  );
}

const edit = () => screen.getByRole('button', { name: 'Edit' });

async function renderOpen(props: React.ComponentProps<typeof Example> = {}) {
  const user = userEvent.setup();
  render(<Example {...props} />);
  await user.click(edit());
  return { user, dialog: screen.getByRole('dialog') };
}

describe('InlineConfigurationPopover', () => {
  it('names the dialog and links the trigger to it', async () => {
    const { dialog } = await renderOpen();

    expect(dialog).toHaveAccessibleName('Blog post');
    expect(dialog).toHaveAccessibleDescription('Reference, required');
    expect(dialog).not.toHaveAttribute('aria-modal');
    expect(edit()).toHaveAttribute('aria-expanded', 'true');
    expect(edit()).not.toHaveAttribute('aria-pressed');
    expect(dialog.id).toBeTruthy();
    expect(edit()).toHaveAttribute('aria-controls', dialog.id);
  });

  it('passes testId and className to the container', async () => {
    await renderOpen({
      content: { className: 'custom', testId: 'my-content' },
    });
    expect(screen.getByTestId('my-content')).toHaveClass('custom');
  });

  it('focuses the first field on open', async () => {
    await renderOpen();
    expect(screen.getByLabelText('Value')).toHaveFocus();
  });

  it('focuses the title when the body has nothing to focus', async () => {
    render(
      <InlineConfigurationPopover isOpen>
        <InlineConfigurationPopover.Trigger>
          Edit
        </InlineConfigurationPopover.Trigger>
        <InlineConfigurationPopover.Content title="Blog post">
          <p>Nothing to set</p>
        </InlineConfigurationPopover.Content>
      </InlineConfigurationPopover>,
    );
    expect(screen.getByRole('heading', { name: 'Blog post' })).toHaveFocus();
  });

  it('puts Move panel and Close panel before the settings', async () => {
    const { user } = await renderOpen();

    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'Close panel' })).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'Move panel' })).toHaveFocus();
  });

  it('stays open on an outside click and when tabbing out and back', async () => {
    const { user } = await renderOpen();

    await user.click(screen.getByRole('button', { name: 'Remove opener' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    screen.getByLabelText('Value').focus();
    await user.tab({ shift: true });
    await user.tab({ shift: true });
    await user.tab({ shift: true });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('dialog')).not.toContainElement(
      document.activeElement as HTMLElement,
    );
  });

  it('closes a nested popup on the first Escape, the panel on the second', async () => {
    const { user } = await renderOpen();

    await user.click(screen.getByRole('button', { name: 'Nested' }));
    expect(screen.getByRole('button', { name: 'Inside nested' })).toBeVisible();

    await user.keyboard('{Escape}');
    expect(screen.queryByText('Inside nested')).not.toBeInTheDocument();
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(edit()).toHaveFocus();
  });

  it('returns focus to the trigger from the Close button', async () => {
    const { user } = await renderOpen();

    await user.click(screen.getByRole('button', { name: 'Close panel' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(edit()).toHaveFocus();
  });

  it('falls back to fallbackFocusRef when the trigger is gone', async () => {
    const { user } = await renderOpen({ fallback: true });

    await user.click(screen.getByRole('button', { name: 'Remove opener' }));
    screen.getByLabelText('Value').focus();
    await user.keyboard('{Escape}');

    expect(screen.getByRole('button', { name: 'Fallback' })).toHaveFocus();
  });

  it('returns focus for a close from inside, but not a close from outside', async () => {
    const { user } = await renderOpen();
    await user.click(screen.getByRole('button', { name: 'Reset and close' }));
    expect(edit()).toHaveFocus();

    await user.click(edit());
    const outside = screen.getByRole('button', { name: 'Fallback' });
    outside.focus();
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Outside' })).toHaveFocus();
  });

  it('moves with the direction buttons and keeps focus on them', async () => {
    const { user, dialog } = await renderOpen();
    const panel = dialog.firstElementChild as HTMLElement;
    const move = screen.getByRole('button', { name: 'Move panel' });

    await user.click(move);
    const right = screen.getByRole('button', { name: 'Move right' });
    await user.click(right);
    await user.keyboard('{Enter}');

    expect(panel).toHaveStyle({ translate: '32px 0px' });
    expect(right).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('button', { name: 'Move right' })).toBeNull();
    expect(move).toHaveFocus();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('drags from the title bar, not from a button, and resets on close', async () => {
    const { user, dialog } = await renderOpen();
    const panel = dialog.firstElementChild as HTMLElement;
    const drag = (target: Element) => {
      fireEvent.pointerDown(target, { button: 0, clientX: 10, clientY: 10 });
      fireEvent.pointerMove(document, { clientX: 30, clientY: 25 });
      fireEvent.pointerUp(document);
    };

    drag(screen.getByRole('button', { name: 'Close panel' }));
    expect(panel).toHaveStyle({ translate: '0px 0px' });

    drag(screen.getByRole('heading', { name: 'Blog post' }));
    expect(panel).toHaveStyle({ translate: '20px 15px' });
    expect(screen.getByLabelText('Value')).toHaveFocus();

    await user.keyboard('{Escape}');
    await user.click(edit());
    expect(screen.getByRole('dialog').firstElementChild).toHaveStyle({
      translate: '0px 0px',
    });
  });

  it('has no move controls unless isDraggable', async () => {
    await renderOpen({ content: { isDraggable: false } });
    expect(screen.queryByRole('button', { name: 'Move panel' })).toBeNull();
  });

  it('has no accessibility violations', async () => {
    const { user } = await renderOpen();
    await user.click(screen.getByRole('button', { name: 'Move panel' }));
    await act(async () => {});
    await expectNoA11yViolations(document.body);
  });
});
