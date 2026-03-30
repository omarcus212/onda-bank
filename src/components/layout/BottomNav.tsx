import { NavLink } from 'react-router-dom';
import { Home, ArrowUpRight, CreditCard, User } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
    {
        path: '/dashboard',
        label: 'Início',
        icon: Home,
        disabled: false
    },
    {
        path: '/transfer',
        label: 'Transferir',
        icon: ArrowUpRight,
        disabled: false
    },
    {
        path: '/cards',
        label: 'Cartões',
        icon: CreditCard,
        disabled: true, // Desabilitado
        tooltip: 'Em breve'
    },
    {
        path: '/profile',
        label: 'Perfil',
        icon: User,
        disabled: true,
        tooltip: 'Em breve'
    },
];

/**
 * BottomNav responsivo
 * Cartões e Perfil desabilitados
 */
export default function BottomNav() {
    return (
        <nav className="bottom-nav-mobile fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
            <div className="max-w-md mx-auto">
                <ul className="flex justify-around items-center">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            {item.disabled ? (
                                // Item desabilitado
                                <div
                                    className="flex flex-col items-center gap-1 px-3 py-2 text-gray-300 cursor-not-allowed"
                                    title={item.tooltip}
                                >
                                    <item.icon className="w-5 h-5" />
                                    <span className="text-xs font-medium">{item.label}</span>
                                </div>
                            ) : (
                                // Item habilitado
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) =>
                                        cn(
                                            'flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors relative',
                                            'text-gray-500 hover:text-gray-700',
                                            isActive && 'text-primary'
                                        )
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <item.icon className="w-5 h-5" />
                                            <span className="text-xs font-medium">{item.label}</span>
                                            {isActive && (
                                                <div className="absolute -bottom-2 w-1 h-1 bg-primary rounded-full" />
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}