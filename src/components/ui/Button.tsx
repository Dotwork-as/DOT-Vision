type Props =
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?:
      | 'primary'
      | 'secondary'
      | 'danger'
      | 'ghost'
      | 'outline'
      | 'success';

    size?: 'xs' | 'sm' | 'md' | 'lg';

    fullWidth?: boolean;

    loading?: boolean;
  };

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled,
  className = '',
  children,
  ...props
}: Props) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeClasses = {
    xs: 'px-2 py-1 text-xs rounded-md',
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-5 py-2 text-sm rounded-xl',
    lg: 'px-6 py-3 text-base rounded-2xl',
  };

  const variantClasses = {
    primary:
      'bg-primary text-white hover:opacity-90',

    secondary:
      'bg-white/10 text-text hover:bg-white/15 backdrop-blur-md',

    danger:
      'bg-red-500 text-white hover:bg-red-600',

    ghost:
      'bg-transparent text-text hover:bg-white/5',

    outline:
      'border border-white/10 text-text hover:bg-white/5',

    success:
      'bg-green-500 text-white hover:bg-green-600',
  };

  return (
    <button
      disabled={disabled || loading}
      className={`
        ${baseClasses}
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      )}

      {children}
    </button>
  );
}