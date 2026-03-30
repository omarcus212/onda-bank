import { formatCurrency } from '../../lib/utils';
import { Card, CardContent } from '../../components/ui/Card';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BalanceCardProps {
    title: string;
    amount: number;
    type: 'income' | 'expense'; // 'income' = entrada (verde), 'expense' = saída (vermelho)
}

export default function BalanceCard({ title, amount, type }: BalanceCardProps) {
    return (
        <Card>
            <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                    {/* Container do ícone com cor de fundo condicional */}
                    <div className={cn(
                        'w-8 h-8 rounded-lg flex items-center justify-center',
                        type === 'income'
                            ? 'bg-green-100 text-green-600'
                            : 'bg-red-100 text-primary'
                    )}>
                        {type === 'income'
                            ? <ArrowDownLeft className="w-4 h-4" />
                            : <ArrowUpRight className="w-4 h-4" />
                        }
                    </div>
                    {/* Título da métrica (ex: "Saldo Atual", "Entradas") */}
                    <span className="text-sm text-gray-600">{title}</span>
                </div>
                {/* Valor formatado usando a utilitário de moeda local (BRL) */}
                <p className={cn(
                    'text-lg font-bold',
                    type === 'income' ? 'text-green-600' : 'text-primary'
                )}>
                    {formatCurrency(amount)}
                </p>
            </CardContent>
        </Card>
    );
}