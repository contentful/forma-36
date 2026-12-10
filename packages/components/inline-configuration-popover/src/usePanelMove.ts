import React from 'react';

export const MOVE_STEP = 16;

const fit = (delta: number, before: number, after: number) =>
  Math.max(Math.min(delta, after), -before);

/**
 * Holds an {x, y} offset for a panel and keeps it inside the viewport. Each
 * time `position` changes (pass `null` while unknown), a panel placed partly
 * off-screen is moved back in.
 * It doesn't know about positioning: apply `style` to the element you pass in.
 * The offset lives as long as the component that calls the hook.
 */
export function usePanelMove(
  ref: React.RefObject<HTMLElement | null>,
  position: unknown = 'static',
) {
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const drag = React.useRef<AbortController>(null);

  const moveBy = React.useCallback(
    (dx: number, dy: number) => {
      const rect = ref.current?.getBoundingClientRect();
      if (rect) {
        dx = fit(dx, rect.left, window.innerWidth - rect.right);
        dy = fit(dy, rect.top, window.innerHeight - rect.bottom);
      }
      setOffset((current) => ({ x: current.x + dx, y: current.y + dy }));
    },
    [ref],
  );

  React.useEffect(() => {
    if (position === null) return;
    const frame = requestAnimationFrame(() => moveBy(0, 0));
    return () => cancelAnimationFrame(frame);
  }, [position, moveBy]);

  React.useEffect(() => () => drag.current?.abort(), []);

  const dragProps = {
    onMouseDown: (event: React.MouseEvent) => {
      if (!(event.target as Element).closest('button:not([data-drag-handle])'))
        event.preventDefault();
    },
    onPointerDown: (event: React.PointerEvent) => {
      const control = (event.target as Element).closest(
        'button, input, select, textarea, a',
      );
      if (
        event.button !== 0 ||
        (control && !control.matches('[data-drag-handle]'))
      )
        return;
      let { clientX: x, clientY: y } = event;
      const controller = (drag.current = new AbortController());
      const { signal } = controller;
      const stop = () => controller.abort();
      document.addEventListener(
        'pointermove',
        (e) => {
          moveBy(e.clientX - x, e.clientY - y);
          ({ clientX: x, clientY: y } = e);
        },
        { signal },
      );
      document.addEventListener('pointerup', stop, { signal });
      document.addEventListener('pointercancel', stop, { signal });
    },
  };

  return {
    moveBy,
    dragProps,
    style: { translate: `${offset.x}px ${offset.y}px` },
  };
}
