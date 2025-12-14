import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Info, AlertCircle, X } from 'lucide-react';
import { Icon } from '../Icon';

export interface ToastProps {
  variant?: 'info' | 'success' | 'danger' | 'warning';
  title?: string;
  message: string;
  duration?: number;
  onClose?: () => void;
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
 * Toast component
 * Temporary notification that appears at the edge of the screen
 */
export const Toast: React.FC<ToastProps> = ({
  variant = 'info',
  title,
  message,
  duration = 5000,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const ToastIcon = iconMap[variant];
  const iconColor = iconColorMap[variant];

  useEffect(() => {
    // Trigger enter animation
    requestAnimationFrame(() => {
      setIsVisible(true);
    });

    // Auto-dismiss after duration
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose?.();
    }, 240); // Match transition-base duration
  };

  return (
    <div
      className={`${variantStyles[variant]} rounded-md p-4 min-w-[320px] max-w-md shadow-lg transition-base ${
        isVisible && !isExiting
          ? 'translate-y-0 opacity-100'
          : 'translate-y-2 opacity-0'
      }`}
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <div className={`flex-shrink-0 ${iconColor}`}>
          <Icon icon={ToastIcon} size="md" aria-hidden="true" />
        </div>
        <div className="flex-1">
          {title && (
            <h4 className="text-sm font-semibold text-text mb-1">{title}</h4>
          )}
          <p className="text-sm text-text">{message}</p>
        </div>
        <button
          onClick={handleClose}
          className="flex-shrink-0 text-muted hover:text-text transition-fast focus-visible:outline-none"
          aria-label="Close notification"
        >
          <Icon icon={X} size="sm" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

/**
 * ToastContainer component
 * Container for managing multiple toast notifications
 */
export const ToastContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div
      className="fixed top-4 right-4 flex flex-col gap-3 pointer-events-none"
      style={{ zIndex: 'var(--z-toast)' }}
    >
      <div className="pointer-events-auto">{children}</div>
    </div>
  );
};
