import { type ReactNode } from 'react';

export type ToastPosition = 'top' | 'bottom' | 'middle';
export type ToastAlign = 'start' | 'center' | 'end';

interface ToastProps {
  position?: ToastPosition;
  align?: ToastAlign;
  children: ReactNode;
}

export const Toast = ({ position = 'bottom', align = 'end', children }: ToastProps) => {
  const positionClasses = {
    top: 'toast-top',
    middle: 'toast-middle',
    bottom: 'toast-bottom',
  };

  const alignClasses = {
    start: 'toast-start',
    center: 'toast-center',
    end: 'toast-end',
  };

  return (
    <div
      className={`toast ${positionClasses[position]} ${alignClasses[align]}`}
      style={{ zIndex: 'var(--z-toast)' }}
    >
      {children}
    </div>
  );
};
