import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import type { InputProps } from '../../types';


export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, helperText, id, ...props }, ref) => {

        // eslint-disable-next-line react-hooks/purity
        const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

        return (
            <div className="w-full">
                {/* Label */}
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        {label}
                    </label>
                )}

                {/* Campo de input */}
                <input
                    ref={ref}
                    id={inputId}
                    className={cn(
                        'w-full px-4 py-3 border rounded-lg outline-none transition-all duration-200',
                        'focus:ring-2 focus:ring-primary focus:border-transparent',
                        'placeholder:text-gray-400',
                        error ? 'border-primary' : 'border-gray-300',
                        className
                    )}
                    {...props}
                />

                {/* Mensagem de erro */}
                {error && (
                    <p className="mt-1 text-sm text-primary">
                        {error}
                    </p>
                )}

                {/* Texto de ajuda */}
                {helperText && !error && (
                    <p className="mt-1 text-sm text-gray-500">
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';