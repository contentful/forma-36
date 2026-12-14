import { describe, expect, it, vi } from 'vitest';
import React, { useRef, useState } from 'react';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Popover } from '@contentful/f36-popover';
import { Badge } from '@contentful/f36-badge';
import { expectNoA11yViolations } from '@/scripts/test/expectNoA11yViolations';

import { GearSixIcon } from '@contentful/f36-icons';
import tokens from '@contentful/f36-tokens';

import { InlineConfigurationPopover, InlineConfigurationPopoverPanel } from '.';
import type { InlineConfigurationPopoverContentProps } from '.';

function Example(props: {
  content?: Partial<InlineConfigurationPopoverContentProps>;
  fallback?: boolean;
  closeOnBlur?: boolean;
  onClose?: () => void;
  isTriggerDisabled?: boolean;
}) {
  const { content, fallback, closeOnBlur, onClose, isTriggerDisabled } = props;
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [removed, setRemoved] = useState(false);
  const [nested, setNested] = useState(false);
  const fallbackRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button type="button" onClick={() => setRemoved(true)}>
        Remove opener
      </button>
      <button type="button" ref={fallbackRef}>
        Fallback
      </button>
      <InlineConfigurationPopover
        isOpen={open}
        onClose={() => {
          onClose?.();
          setOpen(false);
        }}
        fallbackFocusRef={fallback ? fallbackRef : undefined}
        closeOnBlur={closeOnBlur}
      >
        {!removed && (
          <InlineConfigurationPopover.TriggerButton
            isDisabled={isTriggerDisabled}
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
          <input
            aria-label="Value"
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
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
    const field = screen.getByLabelText('Value');
    await user.click(field);
    await user.keyboard('abc');
    expect(field).toHaveValue('abc');
    expect(field).toHaveFocus();
  });

  it('closes with Escape while the dialog itself has focus', async () => {
    const { user } = await renderOpen();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(edit()).toHaveFocus();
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

  it('closes on a click outside and keeps focus on what was clicked', async () => {
    const onClose = vi.fn();
    const { user } = await renderOpen({ onClose });

    await user.click(screen.getByRole('button', { name: 'Fallback' }));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Fallback' })).toHaveFocus();
  });

  it('stays open on a click inside a nested popup', async () => {
    const onClose = vi.fn();
    const { user } = await renderOpen({ onClose });

    await user.click(screen.getByRole('button', { name: 'Nested' }));
    await user.click(screen.getByRole('button', { name: 'Inside nested' }));

    expect(
      screen.getByTestId('cf-ui-inline-configuration-popover-content'),
    ).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes once on a click on the trigger while open, without reopening', async () => {
    const onClose = vi.fn();
    const { user } = await renderOpen({ onClose });

    await user.click(edit());

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(edit()).toHaveAttribute('aria-expanded', 'false');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('stays open on a click outside with closeOnBlur={false}', async () => {
    const onClose = vi.fn();
    const { user } = await renderOpen({ closeOnBlur: false, onClose });

    await user.click(screen.getByRole('button', { name: 'Fallback' }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('stays open when tabbing out and back', async () => {
    const { user, dialog } = await renderOpen();

    screen.getByLabelText('Value').focus();
    await user.tab({ shift: true });
    await user.tab({ shift: true });
    await user.tab({ shift: true });
    expect(dialog).toBeInTheDocument();
    expect(dialog).not.toContainElement(document.activeElement as HTMLElement);

    await user.tab();
    expect(dialog).toBeInTheDocument();
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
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
    await user.click(screen.getByRole('button', { name: 'Fallback' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Fallback' })).toHaveFocus();
  });

  it('moves with the arrow keys on the drag handle and keeps focus on it', async () => {
    const { user, dialog } = await renderOpen();
    const handle = screen.getByRole('button', { name: 'Move panel' });

    handle.focus();
    await user.keyboard('{ArrowRight}{ArrowRight}{Shift>}{ArrowDown}{/Shift}');

    expect(dialog).toHaveStyle({ translate: '32px 64px' });
    expect(handle).toHaveFocus();
  });

  it('drags from the title bar, not from a button, and resets on close', async () => {
    const { user, dialog } = await renderOpen();
    const drag = (target: Element) => {
      fireEvent.pointerDown(target, { button: 0, clientX: 10, clientY: 10 });
      fireEvent.pointerMove(document, { clientX: 30, clientY: 25 });
      fireEvent.pointerUp(document);
    };

    drag(screen.getByRole('button', { name: 'Close panel' }));
    expect(dialog).toHaveStyle({ translate: '0px 0px' });

    drag(screen.getByRole('heading', { name: 'Blog post' }));
    expect(dialog).toHaveStyle({ translate: '20px 15px' });
    expect(screen.getByRole('dialog')).toHaveFocus();

    await user.keyboard('{Escape}');
    await user.click(edit());
    expect(screen.getByRole('dialog')).toHaveStyle({
      translate: '0px 0px',
    });
  });

  it('is draggable by default, and not with isDraggable={false}', async () => {
    await renderOpen();
    expect(
      screen.getByRole('button', { name: 'Move panel' }),
    ).toBeInTheDocument();

    cleanup();
    await renderOpen({ content: { isDraggable: false } });
    expect(screen.queryByRole('button', { name: 'Move panel' })).toBeNull();
  });

  it('does not open from a disabled trigger', async () => {
    const user = userEvent.setup();
    render(<Example isTriggerDisabled />);

    expect(edit()).toBeDisabled();
    await user.click(edit());
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('takes components as title and title bar slot, naming the dialog by the title only', async () => {
    await renderOpen({
      content: {
        title: <Badge variant="featured">Blog post</Badge>,
        titleBarContent: <Badge>In path</Badge>,
      },
    });
    const dialog = screen.getByRole('dialog');
    const heading = screen.getByRole('heading', { name: 'Blog post' });
    const slot = screen.getByText('In path');
    const description = screen.getByText('Reference, required');

    expect(dialog).toHaveAccessibleName('Blog post');
    expect(dialog).toHaveAccessibleDescription('Reference, required');
    expect(heading).not.toContainElement(slot);
    expect(
      heading.compareDocumentPosition(slot) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      slot.compareDocumentPosition(description) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('shows the trigger as active only while open', async () => {
    const user = userEvent.setup();
    render(<Example />);
    expect(edit()).toHaveAttribute('data-state', 'off');
    await user.click(edit());
    expect(edit()).toHaveAttribute('data-state', 'on');
  });

  it('names an icon-only trigger with its aria-label', () => {
    render(
      <InlineConfigurationPopover>
        <InlineConfigurationPopover.TriggerButton
          icon={<GearSixIcon />}
          aria-label="Edit Blog post"
        />
      </InlineConfigurationPopover>,
    );
    expect(
      screen.getByRole('button', { name: 'Edit Blog post' }),
    ).toHaveAttribute('aria-haspopup', 'dialog');
  });

  it('lines up with the Anchor instead of the trigger', async () => {
    render(
      <InlineConfigurationPopover isOpen>
        <InlineConfigurationPopover.Anchor>
          <div data-test-id="row">
            <InlineConfigurationPopover.TriggerButton>
              Edit
            </InlineConfigurationPopover.TriggerButton>
          </div>
        </InlineConfigurationPopover.Anchor>
        <InlineConfigurationPopover.Content title="Blog post" />
      </InlineConfigurationPopover>,
    );
    const row = screen.getByTestId('row');
    row.getBoundingClientRect = () =>
      ({
        x: 100,
        y: 50,
        left: 100,
        top: 50,
        right: 400,
        bottom: 90,
        width: 300,
        height: 40,
        toJSON: () => ({}),
      }) as DOMRect;
    window.dispatchEvent(new Event('resize'));

    await waitFor(() =>
      expect(screen.getByRole('dialog').style.transform).toMatch(
        /^translate\(92px,/,
      ),
    );
  });

  it('renders the footer after the settings, with actions spread apart', async () => {
    await renderOpen({
      content: {
        footer: (
          <>
            <button type="button">Reset</button>
            <button type="button">Clear</button>
          </>
        ),
      },
    });
    const footer = screen.getByRole('button', { name: 'Reset' })
      .parentElement as HTMLElement;
    expect(footer).toContainElement(
      screen.getByRole('button', { name: 'Clear' }),
    );
    expect(footer).toHaveStyle({ justifyContent: 'space-between' });
    expect(
      screen.getByLabelText('Value').compareDocumentPosition(footer) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('uses custom labels for the header buttons', async () => {
    await renderOpen({
      content: { labels: { close: 'Close settings', move: 'Move settings' } },
    });
    expect(
      screen.getByRole('button', { name: 'Close settings' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Move settings' }),
    ).toBeInTheDocument();
  });

  it('renders inside its container by default and at the end of the page with usePortal', async () => {
    const user = userEvent.setup();
    const { container } = render(<Example />);
    await user.click(edit());
    expect(container).toContainElement(screen.getByRole('dialog'));

    cleanup();
    const portalled = render(
      <InlineConfigurationPopover isOpen usePortal>
        <InlineConfigurationPopover.TriggerButton>
          Edit
        </InlineConfigurationPopover.TriggerButton>
        <InlineConfigurationPopover.Content title="Blog post" />
      </InlineConfigurationPopover>,
    );
    expect(portalled.container).not.toContainElement(
      screen.getByRole('dialog'),
    );
  });

  it('renders the standalone Panel with its own surface and Close only with onClose', () => {
    const { rerender } = render(
      <InlineConfigurationPopoverPanel title="Blog post" testId="panel" />,
    );
    expect(screen.getByTestId('panel')).toHaveStyle({
      backgroundColor: tokens.colorWhite,
    });
    expect(screen.queryByRole('button', { name: 'Close panel' })).toBeNull();

    rerender(
      <InlineConfigurationPopoverPanel
        title="Blog post"
        testId="panel"
        withSurface={false}
        onClose={() => {}}
      />,
    );
    expect(screen.getByTestId('panel')).not.toHaveStyle({
      backgroundColor: tokens.colorWhite,
    });
    expect(
      screen.getByRole('button', { name: 'Close panel' }),
    ).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    await renderOpen();
    await expectNoA11yViolations(document.body);
  });
});
