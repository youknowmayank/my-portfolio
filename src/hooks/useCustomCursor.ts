import { useEffect, useState } from 'react';

export interface CursorState {
  x: number;
  y: number;
  hovered: boolean;
  cursorType: 'default' | 'pointer' | 'view' | 'copy' | 'drag' | 'text';
  label: string;
}

export function useCustomCursor() {
  const [cursor, setCursor] = useState<CursorState>({
    x: -100,
    y: -100,
    hovered: false,
    cursorType: 'default',
    label: '',
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const cursorAttr = interactiveEl?.getAttribute('data-cursor') || '';
      const cursorLabel = interactiveEl?.getAttribute('data-cursor-label') || '';
      const isClickable = Boolean(
        interactiveEl ||
        target?.closest('button') ||
        target?.closest('a') ||
        target?.closest('input') ||
        target?.closest('textarea')
      );

      let type: CursorState['cursorType'] = 'default';
      if (cursorAttr === 'view') type = 'view';
      else if (cursorAttr === 'copy') type = 'copy';
      else if (cursorAttr === 'drag') type = 'drag';
      else if (cursorAttr === 'text') type = 'text';
      else if (isClickable) type = 'pointer';

      setCursor({
        x: e.clientX,
        y: e.clientY,
        hovered: isClickable,
        cursorType: type,
        label: cursorLabel,
      });
    };

    const handleMouseLeave = () => {
      setCursor((prev) => ({ ...prev, hovered: false, cursorType: 'default', label: '' }));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return cursor;
}
