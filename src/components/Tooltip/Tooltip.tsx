import { type ReactNode } from 'react';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

interface TooltipProps {
  content: string;
  position?: TooltipPosition;
  children: ReactNode;
}

export const Tooltip = ({ content, position = 'top', children }: TooltipProps) => {
  const positionClasses = {
    top: 'tooltip-top',
    bottom: 'tooltip-bottom',
    left: 'tooltip-left',
    right: 'tooltip-right',
  };

  return (
    <div className={`tooltip ${positionClasses[position]}`} data-tip={content}>
      {children}
    </div>
  );
};
