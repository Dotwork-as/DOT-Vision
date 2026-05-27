'use client';

import { setMode } from '@/src/store/preview/preview.slice';

import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import Button from './Button';

export default function PreviewModeSwitcher() {
  const dispatch = useAppDispatch();

  const mode = useAppSelector((state) => state.preview.mode);

  const items = [
    {
      key: 'data',
      label: 'Data',
    },
    {
      key: 'loading',
      label: 'Loading',
    },
    {
      key: 'error',
      label: 'Error',
    },
  ] as const;

  return (
    <div className="flex items-center gap-2">
      {items.map((item) => {
        const active = mode === item.key;

        return (
          <Button
            key={item.key}
            onClick={() => dispatch(setMode(item.key))}
            variant={active ? 'primary' : 'ghost'}
            size="sm"
            className={!active ? 'text-text/100' : ''}
          >
            {item.label}
          </Button>
        );
      })}
    </div>
  );
}
