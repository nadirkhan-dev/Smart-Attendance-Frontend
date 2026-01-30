import { forwardRef } from 'react';
import type { ButtonProps } from './types';

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      className = '',
      children,
      iconLeft,
      ...props
    },
    ref,
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center gap-2
      font-medium rounded-xl
      transition-all duration-200 cursor-pointer
      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50
      disabled:opacity-50 disabled:cursor-not-allowed
    `;

    const sizeStyles = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    const variantStyles = {
      primary: 'bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg',
      secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
      outline: 'bg-white text-primary border-2 border-primary  hover:text-primary transition-colors hover-shadow-md',
      dark: 'bg-black text-white hover:bg-gray-800',
      'outline-icon': 'bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white',
      red: "bg-red-500 hover:bg-red-600 text-white text-md shadow-md hover:shadow-lg",
      orange: "bg-orange-500 text-white text-md shadow-md hover:shadow-lg"
    };

    const combinedStyles = [
      baseStyles,
      sizeStyles[size],
      variantStyles[variant],
      className,
    ].join(' ');

    return (
      <button
        ref={ref}
        className={combinedStyles}
        {...props}
      >
        {iconLeft && <span className="flex-shrink-0">{iconLeft}</span>}
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
export default Button;