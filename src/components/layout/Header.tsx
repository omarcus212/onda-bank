import { useAuthStore } from '../../stores/useAuthStore';
import { LogOut, Bell, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../lib/utils';

interface HeaderProps {
    title?: string;
    showBalance?: boolean;
    balance?: number;
}

/**
 * Header responsivo - Mobile e Desktop
 */
export default function Header({
    title = 'Dashboard',
    showBalance = false,
    balance = 0
}: HeaderProps) {
    const navigate = useNavigate();
    const { user, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="bg-dark text-white">
            {/* Versão Desktop */}
            <div className="hidden lg:block">
                <div className="container-max py-6">
                    <div className="flex justify-between items-center">
                        {/* Logo e Nav */}
                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                    <Wallet className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xl font-bold">Onda Finance</span>
                            </div>

                            {/* Navegação Desktop */}
                            <nav className="flex items-center gap-6">
                                <button
                                    onClick={() => navigate('/dashboard')}
                                    className="text-gray-300 hover:text-white transition"
                                >
                                    Dashboard
                                </button>
                                <button
                                    onClick={() => navigate('/transfer')}
                                    className="text-gray-300 hover:text-white transition"
                                >
                                    Transferir
                                </button>
                                <button
                                    disabled
                                    className="text-gray-500 cursor-not-allowed"
                                    title="Em breve"
                                >
                                    Cartões
                                </button>
                                <button
                                    disabled
                                    className="text-gray-500 cursor-not-allowed"
                                    title="Em breve"
                                >
                                    Perfil
                                </button>
                            </nav>
                        </div>

                        {/* User e Ações */}
                        <div className="flex items-center gap-4">
                            <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                                <Bell className="w-5 h-5 text-gray-400" />
                            </button>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                                    <span className="font-semibold text-sm">
                                        {user?.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-semibold">{user?.name}</p>
                                    <p className="text-xs text-gray-400">{user?.email}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 hover:bg-gray-800 rounded-lg transition"
                                aria-label="Sair"
                            >
                                <LogOut className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>
                    </div>

                    {/* Saldo Desktop */}
                    {showBalance && (
                        <div className="mt-8 pt-6 border-t border-gray-800">
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Saldo disponível</p>
                                    <h2 className="text-4xl font-bold">{formatCurrency(balance)}</h2>
                                    <p className="text-xs text-gray-500 mt-1">Atualizado agora</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-gray-400 text-sm">Titular</p>
                                    <p className="font-semibold">{user?.name}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Versão Mobile */}
            <div className="lg:hidden p-6 pb-8">
                <div className="max-w-md mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                                <span className="font-semibold text-sm">
                                    {user?.name.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Bom dia,</p>
                                <p className="font-semibold">{user?.name}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                                <Bell className="w-5 h-5 text-gray-400" />
                            </button>
                            <button
                                onClick={handleLogout}
                                className="p-2 hover:bg-gray-800 rounded-lg transition"
                                aria-label="Sair"
                            >
                                <LogOut className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>
                    </div>

                    <div>
                        <h1 className="text-xl font-semibold mb-2">{title}</h1>
                        {showBalance && (
                            <>
                                <p className="text-gray-400 text-sm mb-1">Saldo disponível</p>
                                <h2 className="text-3xl font-bold">{formatCurrency(balance)}</h2>
                                <p className="text-xs text-gray-500 mt-1">Atualizado agora</p>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}