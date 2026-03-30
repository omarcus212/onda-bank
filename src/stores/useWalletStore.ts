import { create } from 'zustand';
import { type Transaction, type WalletState } from '../types';
import { mockTransactions, mockBalance } from '../services/mockData';

/**
 * Store da carteira - saldo e transações
 * Gerencia o estado financeiro global do usuário.
 */
export const useWalletStore = create<WalletState>((set) => ({
    // Define o saldo inicial vindo dos dados mockados
    balance: mockBalance,
    // Define a lista de transações inicial vinda dos dados mockados
    transactions: mockTransactions,

    // Adiciona uma nova transação ao início da lista (mais recente primeiro)
    addTransaction: (transaction: Transaction) => {
        set((state) => ({
            transactions: [transaction, ...state.transactions],
        }));
    },

    // Atualiza o saldo subtraindo o valor informado (usado em saídas/transferências)
    updateBalance: (amount: number) => {
        set((state) => ({
            balance: state.balance - amount,
        }));
    },

    // Restaura o saldo e as transações para os valores originais do mock
    reset: () => {
        set({
            balance: mockBalance,
            transactions: mockTransactions,
        });
    },
}));