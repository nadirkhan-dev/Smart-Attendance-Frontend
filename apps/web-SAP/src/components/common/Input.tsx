import { forwardRef } from 'react';
import type { InputProps } from './types';

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  (
    {
      as = 'input',
      variant = 'primary',
      inputSize = 'md',
      className = '',
      label,
      error,
      register,
      required,
      iconLeft,
      iconRight,
      ...props
    },
    ref,
  ) => {
    const baseStyles = `
      w-full
      font-medium
      rounded-xl
      border
      focus:outline-none
      focus:ring-2
      focus:ring-[var(--primary)]
      focus:ring-opacity-50
      transition-all
      bg-[var(--card-bg)]
      text-[var(--text-dark)]
      placeholder:text-[var(--text-medium)]
      ${iconLeft ? 'pl-11' : 'pl-4'}
      ${iconRight ? 'pr-11' : 'pr-4'}
      ${error ? 'border-red-500' : 'border-[var(--border)]'}
    `;

    const sizeStyles = {
      sm: 'py-2.5 text-sm',
      md: 'py-3 text-base',
      lg: 'py-4 text-lg',
    };

    const variantStyles = {
      primary: 'bg-[var(--card-bg)]',
      outline: 'bg-transparent border-[var(--border)]',
      ghost: 'bg-transparent border-transparent focus:border-[var(--primary)]',
    };

    const combinedStyles = [
      baseStyles,
      sizeStyles[inputSize],
      variantStyles[variant],
      className,
    ].join(' ');

    const registerProps = register
      ? ((): Record<string, unknown> => {
          const { ref: _regRef, ...rest } = register;
          void _regRef;
          return rest;
        })()
      : {};

    return (
      <div className="space-y-1.5 w-full">
        {label && (
          <label className="block text-sm font-medium text-[var(--text-dark)]">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}

        <div className="relative">
          {iconLeft && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-medium)] pointer-events-none">
              {iconLeft}
            </div>
          )}

          {as === 'textarea' ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              className={combinedStyles}
              rows={4}
              {...registerProps}
              {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              className={combinedStyles}
              {...registerProps}
              {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
            />
          )}

          {iconRight && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-medium)]">
              {iconRight}
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-500 text-xs mt-1">
            {Array.isArray(error) ? error[0] : error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
export default Input;