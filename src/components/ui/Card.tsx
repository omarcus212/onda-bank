import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'outlined';
}

// Card container
export const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = 'default', children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    variant === 'default' ? 'bg-white rounded-xl shadow-sm' : 'bg-white rounded-xl border border-gray-200',
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

// Header do Card
export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, children, ...props }, ref) => (
        <div
            ref={ref}
            className={cn('px-4 py-3 border-b border-gray-100', className)}
            {...props}
        >
            {children}
        </div>
    )
);

// Conteúdo do Card
export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, children, ...props }, ref) => (
        <div ref={ref} className={cn('p-4', className)} {...props}>
            {children}
        </div>
    )
);

// Footer do Card
export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, children, ...props }, ref) => (
        <div
            ref={ref}
            className={cn('px-4 py-3 border-t border-gray-100', className)}
            {...props}
        >
            {children}
        </div>
    )
);

Card.displayName = 'Card';
CardHeader.displayName = 'CardHeader';
CardContent.displayName = 'CardContent';
CardFooter.displayName = 'CardFooter';