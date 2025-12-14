export type LoaderType = 'spinner' | 'dots' | 'ring' | 'ball' | 'bars' | 'infinity';
export type LoaderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface LoaderProps {
  type?: LoaderType;
  size?: LoaderSize;
}

export const Loader = ({ type = 'spinner', size = 'md' }: LoaderProps) => {
  const typeClasses = {
    spinner: 'loading-spinner',
    dots: 'loading-dots',
    ring: 'loading-ring',
    ball: 'loading-ball',
    bars: 'loading-bars',
    infinity: 'loading-infinity',
  };

  const sizeClasses = {
    xs: 'loading-xs',
    sm: 'loading-sm',
    md: 'loading-md',
    lg: 'loading-lg',
    xl: 'loading-xl',
  };

  return <span className={`loading ${typeClasses[type]} ${sizeClasses[size]}`}></span>;
};
