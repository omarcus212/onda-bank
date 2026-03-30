import { useWalletStore } from '../stores/useWalletStore';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';
import DesktopSidebar from '../components/layout/DesktopSidebar';
import TransactionItem from '../components/common/TransactionItem';
import BalanceCard from '../components/common/BalanceCard';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function DashboardPage() {
    const navigate = useNavigate();
    const { balance, transactions } = useWalletStore();

    const income = transactions
        .filter((t) => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar Desktop */}
            <DesktopSidebar />

            {/* Conteúdo Principal */}
            <div className="lg:ml-64 pb-20 lg:pb-0">
                <Header title="Dashboard" showBalance balance={balance} />

                <main className="container-max py-6">
                    <div className="max-w-5xl mx-auto">
                        {/* Cards de Resumo */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                            <BalanceCard title="Entradas" amount={income} type="income" />
                            <BalanceCard title="Saídas" amount={expense} type="expense" />
                            <BalanceCard title="Saldo Atual" amount={balance} type="income" />
                        </div>

                        {/* Lista de Transações */}
                        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-semibold text-gray-900 text-lg">Últimas transações</h3>
                                <button className="text-sm text-primary hover:underline">
                                    Ver todas
                                </button>
                            </div>
                            <div className="space-y-3">
                                {transactions.map((transaction) => (
                                    <TransactionItem key={transaction.id} transaction={transaction} />
                                ))}
                            </div>
                        </div>

                        {/* Botão Transferir */}
                        <Button
                            className="w-full md:w-auto"
                            size="lg"
                            onClick={() => navigate('/transfer')}
                        >
                            <ArrowUpRight className="w-5 h-5 mr-2" />
                            Nova Transferência
                        </Button>
                    </div>
                </main>

                <BottomNav />
            </div>
        </div>
    );
}