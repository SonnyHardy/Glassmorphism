import type {ReactNode} from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, type LucideIcon } from 'lucide-react';

export type AlertType = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  type?: AlertType;
  children: ReactNode;
  icon?: LucideIcon;
}

const defaultIcons: Record<AlertType, LucideIcon> = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
};

export const Alert = ({ type = 'info', children, icon }: AlertProps) => {
  const Icon = icon || defaultIcons[type];

  const typeClasses = {
    info: 'alert-info',
    success: 'alert-success',
    warning: 'alert-warning',
    error: 'alert-error',
  };

  return (
    <div role="alert" className={`alert ${typeClasses[type]}`}>
      <Icon size={20} />
      <span>{children}</span>
    </div>
  );
};
