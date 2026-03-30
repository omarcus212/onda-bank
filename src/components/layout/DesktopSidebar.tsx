import { NavLink, useNavigate } from 'react-router-dom';
import {
    Home,
    ArrowUpRight,
    CreditCard,
    User,
    LogOut,
    Wallet
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuthStore } from '../../stores/useAuthStore';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home, disabled: false },
    { path: '/transfer', label: 'Transferir', icon: ArrowUpRight, disabled: false },
    { path: '/cards', label: 'Cartões', icon: CreditCard, disabled: true },
    { path: '/profile', label: 'Perfil', icon: User, disabled: true },
];

export default function DesktopSidebar() {
    const navigate = useNavigate();
    const { user, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <aside className="hidden lg:flex flex-col w-64 bg-dark text-white min-h-screen fixed left-0 top-0">
            {/* Logo */}
            <div className="p-6 border-b border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <Wallet className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold">Onda Finance</span>
                </div>
            </div>

            {/* Navegação */}
            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            {item.disabled ? (
                                <div
                                    className="flex items-center gap-3 px-4 py-3 text-gray-500 cursor-not-allowed rounded-lg"
                                    title="Em breve"
                                >
                                    <item.icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </div>
                            ) : (
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) =>
                                        cn(
                                            'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                                            'text-gray-300 hover:text-white hover:bg-gray-800',
                                            isActive && 'bg-primary text-white'
                                        )
                                    }
                                >
                                    <item.icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </NavLink>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>

            {/* User e Logout */}
            <div className="p-4 border-t border-gray-800">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="font-semibold text-sm">
                            {user?.name.charAt(0).toUpperCase()}
                        </span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">{user?.name}</p>
                        <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition"
                >
                    <LogOut className="w-4 h-4" />
                    <span>Sair</span>
                </button>
            </div>
        </aside>
    );
}