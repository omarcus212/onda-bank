import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import type { SelectProps } from '../../types';

// Componente Select
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, options, placeholder, id, ...props }, ref) => {
        // eslint-disable-next-line react-hooks/purity
        const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

        return (
            <div className="w-full">
                {/* Label */}
                {label && (
                    <label
                        htmlFor={selectId}
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        {label}
                    </label>
                )}

                {/* Select field */}
                <div className="relative">
                    <select
                        ref={ref}
                        id={selectId}
                        className={cn(
                            'w-full px-4 py-3 border rounded-lg outline-none transition-all duration-200',
                            'focus:ring-2 focus:ring-primary focus:border-transparent',
                            'appearance-none bg-white',
                            error ? 'border-primary' : 'border-gray-300',
                            className
                        )}
                        {...props}
                    >
                        {/* Placeholder */}
                        {placeholder && (
                            <option value="" disabled>
                                {placeholder}
                            </option>
                        )}

                        {/* Opções */}
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>

                    {/* Ícone de seta */}
                    <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                {/* Mensagem de erro */}
                {error && (
                    <p className="mt-1 text-sm text-primary">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Select.displayName = 'Select';