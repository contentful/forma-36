import { describe, expect, it } from 'vitest';
import React, { useRef, useState } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Popover } from '@contentful/f36-popover';
import { Badge } from '@contentful/f36-badge';
import { expectNoA11yViolations } from '@/scripts/test/expectNoA11yViolations';

import { InlineConfigurationPopover } from '.';
import type { InlineConfigurationPopoverContentProps } from '.';

function Example(props: {
  content?: Partial<InlineConfigurationPopoverContentProps>;
  fallback?: boolean;
  closeOnBlur?: boolean;
  withField?: boolean;
}) {
  const { content, fallback, closeOnBlur, withField = true } = props;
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
        closeOnBlur={closeOnBlur}
      >
        {!removed && (
          <InlineConfigurationPopover.TriggerButton
            onClick={() => setOpen(!open)}
          >
            Edit
          </InlineConfigurationPopover.TriggerButton>
        )}
        <InlineConfigurationPopover.Content
          title="Blog post"
          description="Reference, required"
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

  it('keeps focus in a field while the parent re-renders', async () => {
    const { user } = await renderOpen();
    await user.click(screen.getByLabelText('Value'));
    await user.keyboard('abc');
    expect(screen.getByLabelText('Value')).toHaveFocus();
  });

  it('closes with Escape while the dialog itself has focus', async () => {
    const { user } = await renderOpen();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(edit()).toHaveFocus();
  });

  it('accepts a component as the title and still names the dialog', async () => {
    render(
      <InlineConfigurationPopover isOpen>
        <InlineConfigurationPopover.TriggerButton>
          Edit
        </InlineConfigurationPopover.TriggerButton>
        <InlineConfigurationPopover.Content
          title={<Badge variant="featured">Blog post</Badge>}
          description="Reference, required"
        />
      </InlineConfigurationPopover>,
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAccessibleName('Blog post');
    expect(dialog).toHaveAccessibleDescription('Reference, required');
  });

  it('starts focus at the top and tabs down in visual order', async () => {
    const { user } = await renderOpen();

    expect(screen.getByRole('dialog')).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Move panel' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Close panel' })).toHaveFocus();
    await user.tab();
    expect(screen.getByLabelText('Value')).toHaveFocus();
  });

  it('closes on a click outside, but not on the trigger or a nested popup', async () => {
    const { user } = await renderOpen();

    await user.click(screen.getByRole('button', { name: 'Nested' }));
    await user.click(screen.getByRole('button', { name: 'Inside nested' }));
    expect(
      screen.getByTestId('cf-ui-inline-configuration-popover-content'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Fallback' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Fallback' })).toHaveFocus();

    await user.click(edit());
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('stays open on an outside click with closeOnBlur={false}', async () => {
    const { user } = await renderOpen({ closeOnBlur: false });
    await user.click(screen.getByRole('button', { name: 'Fallback' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('stays open when tabbing out and back', async () => {
    const { user } = await renderOpen();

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

    fireEvent.click(screen.getByRole('button', { name: 'Remove opener' }));
    screen.getByLabelText('Value').focus();
    await user.keyboard('{Escape}');

    expect(screen.getByRole('button', { name: 'Fallback' })).toHaveFocus();
  });

  it('does not move focus when closed from outside', async () => {
    const { user } = await renderOpen();
    screen.getByRole('button', { name: 'Fallback' }).focus();
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Outside' })).toHaveFocus();
  });

  it('moves with the arrow keys on the drag handle and keeps focus on it', async () => {
    const { user, dialog } = await renderOpen();
    const panel = dialog;
    const handle = screen.getByRole('button', { name: 'Move panel' });

    handle.focus();
    await user.keyboard('{ArrowRight}{ArrowRight}{Shift>}{ArrowDown}{/Shift}');

    expect(panel).toHaveStyle({ translate: '32px 64px' });
    expect(handle).toHaveFocus();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('drags from the title bar, not from a button, and resets on close', async () => {
    const { user, dialog } = await renderOpen();
    const panel = dialog;
    const drag = (target: Element) => {
      fireEvent.pointerDown(target, { button: 0, clientX: 10, clientY: 10 });
      fireEvent.pointerMove(document, { clientX: 30, clientY: 25 });
      fireEvent.pointerUp(document);
    };

    drag(screen.getByRole('button', { name: 'Close panel' }));
    expect(panel).toHaveStyle({ translate: '0px 0px' });

    drag(screen.getByRole('heading', { name: 'Blog post' }));
    expect(panel).toHaveStyle({ translate: '20px 15px' });
    expect(screen.getByRole('dialog')).toHaveFocus();

    await user.keyboard('{Escape}');
    await user.click(edit());
    expect(screen.getByRole('dialog')).toHaveStyle({
      translate: '0px 0px',
    });
  });

  it('is draggable by default', async () => {
    await renderOpen();
    expect(
      screen.getByRole('button', { name: 'Move panel' }),
    ).toBeInTheDocument();
  });

  it('renders the title bar slot between title and description, outside the name', async () => {
    await renderOpen({
      content: { titleBarContent: <Badge>In path</Badge> },
    });
    const dialog = screen.getByRole('dialog');
    const order = [
      ...dialog.querySelectorAll(
        'h2, [data-test-id="cf-ui-badge"], [id^="inline-configuration-popover-description"]',
      ),
    ].map((el) => (el.tagName === 'H2' ? 'title' : el.textContent));
    expect(order).toEqual(['title', 'In path', 'Reference, required']);
    expect(dialog).toHaveAccessibleName('Blog post');
  });

  it('has no move controls with isDraggable={false}', async () => {
    await renderOpen({ content: { isDraggable: false } });
    expect(screen.queryByRole('button', { name: 'Move panel' })).toBeNull();
  });

  it('has no accessibility violations', async () => {
    await renderOpen();
    await act(async () => {});
    await expectNoA11yViolations(document.body);
  });
});
