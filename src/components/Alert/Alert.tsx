import React, { type HTMLAttributes, type ReactNode } from 'react';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';
import { Icon } from '../Icon';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'danger' | 'warning';
  title?: string;
  children: ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const variantStyles = {
  info: 'glass border-l-4 border-l-primary',
  success: 'glass border-l-4 border-l-success',
  danger: 'glass border-l-4 border-l-danger',
  warning: 'glass border-l-4 border-l-primary',
};

const iconMap = {
  info: Info,
  success: CheckCircle,
  danger: XCircle,
  warning: AlertCircle,
};

const iconColorMap = {
  info: 'text-primary',
  success: 'text-success',
  danger: 'text-danger',
  warning: 'text-primary',
};

/**
 * Alert component
 * Contextual feedback messages for user actions
 */
export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  dismissible = false,
  onDismiss,
  className = '',
  ...props
}) => {
  const AlertIcon = iconMap[variant];
  const iconColor = iconColorMap[variant];

  return (
    <div
      className={`${variantStyles[variant]} rounded-md p-4 ${className}`}
      role="alert"
      {...props}
    >
      <div className="flex items-start gap-3">
        <div className={`flex-shrink-0 ${iconColor}`}>
          <Icon icon={AlertIcon} size="md" aria-hidden="true" />
        </div>
        <div className="flex-1">
          {title && (
            <h3 className="text-sm font-semibold text-text mb-1">{title}</h3>
          )}
          <div className="text-sm text-text">{children}</div>
        </div>
        {dismissible && onDismiss && (
          <button
            onClick={onDismiss}
            className="flex-shrink-0 text-muted hover:text-text transition-fast focus-visible:outline-none"
            aria-label="Dismiss alert"
          >
            <Icon icon={X} size="sm" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
};
