// Tipo de usuário
export interface User {
    id: string;
    name: string;
    email: string;
}

// Tipo de transação
export interface Transaction {
    id: string;
    title: string;
    amount: number;
    type: 'income' | 'expense';
    date: string;
    category: string;
    description?: string;
}

// Tipo de transferência
export interface TransferData {
    recipientName: string;
    recipientKey: string;
    amount: number;
    description?: string;
}

// Estado da autenticação
export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
}

// Estado da carteira
export interface WalletState {
    balance: number;
    transactions: Transaction[];
    addTransaction: (transaction: Transaction) => void;
    updateBalance: (amount: number) => void;
    reset: () => void;
}

// Props comuns de botão
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    children: React.ReactNode;
}

// Props de input
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

// Props de select
export interface SelectOption {
    value: string;
    label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: SelectOption[];
    placeholder?: string;
}