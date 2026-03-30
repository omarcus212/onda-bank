import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/useAuthStore';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

/**
 * Protege rotas que exigem autenticação
 * Redireciona para login se não estiver autenticado
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const location = useLocation();

    if (!isAuthenticated) {
        // Salva localização para redirect após login
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    return <>{children}</>;
}