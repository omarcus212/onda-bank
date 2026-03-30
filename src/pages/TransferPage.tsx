import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { transferSchema, type TransferFormData } from '../lib/validations';
import { useWalletStore } from '../stores/useWalletStore';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';
import DesktopSidebar from '../components/layout/DesktopSidebar';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { formatCurrency } from '../lib/utils';
import { ArrowUpRight } from 'lucide-react';
import Swal from 'sweetalert2';

export default function TransferPage() {
    const navigate = useNavigate();

    // dados da carteira extraídos da store global
    const { balance, updateBalance, addTransaction } = useWalletStore();

    const [loading, setLoading] = useState(false); // Estado para controlar o feedback de envio

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<TransferFormData>({
        resolver: zodResolver(transferSchema),
    });

    // Observa o campo 'amount' em tempo real para cálculos derivados
    const amountValue = watch('amount');
    const transferAmount = Number(amountValue) || 0;

    // Verifica se há saldo suficiente para o valor digitado
    const hasEnoughBalance = transferAmount <= balance;

    /**
     * Processa a transferência após a validação do formulário
     */
    const onSubmit = async (data: TransferFormData) => {

        if (!hasEnoughBalance) {
            Swal.fire({
                icon: 'error',
                title: 'Saldo Insuficiente',
                text: 'Você não tem saldo suficiente para esta transferência.',
                confirmButtonColor: '#C0392B',
            });
            return;
        }

        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Monta o objeto da nova transação com os dados do formulário
        const newTransaction = {
            id: Date.now().toString(),
            title: `Transferência para ${data.recipientName}`,
            amount: Number(data.amount),
            type: 'expense' as const,
            date: new Date().toISOString(),
            category: 'Transferência',
            description: data.description,
        };

        // Executa as mutações de estado na store da carteira
        updateBalance(Number(data.amount));
        addTransaction(newTransaction);

        setLoading(false);

        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Transferência realizada com sucesso!',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            background: '#10B981',
            color: '#fff',
            iconColor: '#fff',
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer);
                toast.addEventListener('mouseleave', Swal.resumeTimer);
            },
        });

        setTimeout(() => {
            navigate('/dashboard');
        }, 500);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sidebar Desktop */}
            <DesktopSidebar />

            {/* Conteúdo Principal */}
            <div className="lg:ml-64 pb-20 lg:pb-0">
                <Header title="Transferir" />

                <main className="container-max py-6">
                    <div className="max-w-2xl mx-auto">
                        {/* Card de Valor */}
                        <div className="bg-white rounded-xl shadow-sm p-6 mb-6 text-center">
                            <p className="text-sm text-gray-500 mb-2">Valor da transferência</p>
                            <p className="text-4xl font-bold text-primary">
                                {transferAmount > 0 ? formatCurrency(transferAmount) : 'R$ 0,00'}
                            </p>
                            <p className="text-sm text-gray-500 mt-2">
                                Saldo disponível: <span className="font-semibold text-gray-900">{formatCurrency(balance)}</span>
                            </p>
                            {!hasEnoughBalance && transferAmount > 0 && (
                                <p className="text-sm text-primary mt-2 font-medium">⚠️ Saldo insuficiente!</p>
                            )}
                        </div>

                        {/* Formulário */}
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white rounded-xl shadow-sm p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Nome do destinatário"
                                    placeholder="Ex: João Silva"
                                    error={errors.recipientName?.message}
                                    {...register('recipientName')}
                                />

                                <Input
                                    label="Chave PIX"
                                    placeholder="CPF, e-mail ou telefone"
                                    error={errors.recipientKey?.message}
                                    {...register('recipientKey')}
                                />
                            </div>

                            <Input
                                label="Valor"
                                type="number"
                                placeholder="0,00"
                                error={errors.amount?.message}
                                {...register('amount')}
                            />

                            <Input
                                label="Descrição (opcional)"
                                placeholder="Ex: Pagamento do almoço"
                                error={errors.description?.message}
                                {...register('description')}
                            />

                            <Button
                                type="submit"
                                className="w-full"
                                size="lg"
                                isLoading={loading}
                                disabled={!hasEnoughBalance || transferAmount <= 0}
                            >
                                <ArrowUpRight className="w-5 h-5 mr-2" />
                                Confirmar Transferência
                            </Button>
                        </form>
                    </div>
                </main>

                {/* BottomNav Mobile */}
                <BottomNav />
            </div>
        </div>
    );
}