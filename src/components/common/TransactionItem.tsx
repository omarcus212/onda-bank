import type { Transaction } from '../../types';
import { formatDate, formatCurrency } from '../../lib/utils';
import { ShoppingCart, ArrowUpRight, ArrowDownLeft, TrendingUp, CreditCard } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TransactionItemProps {
    transaction: Transaction;
}

/**
 * Item individual de transação na lista
 */
export default function TransactionItem({ transaction }: TransactionItemProps) {

    // Ícone baseado na categoria
    const getCategoryIcon = () => {
        switch (transaction.category) {
            case 'Alimentação': return <ShoppingCart className="w-5 h-5" />;
            case 'Transferência':
                return transaction.type === 'income'
                    ? <ArrowDownLeft className="w-5 h-5" />
                    : <ArrowUpRight className="w-5 h-5" />;
            case 'Transporte': return <TrendingUp className="w-5 h-5" />;
            default: return <CreditCard className="w-5 h-5" />;
        }
    };

    return (
        <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
            {/* Ícone e Informações */}
            <div className="flex items-center gap-3">
                <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    transaction.type === 'income'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-gray-100 text-gray-700'
                )}>
                    {getCategoryIcon()}
                </div>

                <div>
                    <p className="font-medium text-gray-900 text-sm">{transaction.title}</p>
                    <p className="text-xs text-gray-500">{formatDate(transaction.date)}</p>
                </div>
            </div>

            {/* Valor */}
            <p className={cn(
                'font-semibold text-sm',
                transaction.type === 'income' ? 'text-green-600' : 'text-gray-900'
            )}>
                {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
            </p>
        </div>
    );
}