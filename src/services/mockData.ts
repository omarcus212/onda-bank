import { type Transaction } from '../types';

// Transações mockadas
export const mockTransactions: Transaction[] = [
    {
        id: '1',
        title: 'Mercado Extra',
        amount: 187.50,
        type: 'expense',
        date: '2024-01-15T10:30:00',
        category: 'Alimentação',
    },
    {
        id: '2',
        title: 'Transferência recebida',
        amount: 1200.00,
        type: 'income',
        date: '2024-01-14T09:00:00',
        category: 'Transferência',
    },
    {
        id: '3',
        title: 'Posto Ipiranga',
        amount: 150.00,
        type: 'expense',
        date: '2024-01-13T18:45:00',
        category: 'Transporte',
    },
    {
        id: '4',
        title: 'Salário',
        amount: 5000.00,
        type: 'income',
        date: '2024-01-05T08:00:00',
        category: 'Renda',
    },
];

// Saldo inicial
export const mockBalance = 4820.00;