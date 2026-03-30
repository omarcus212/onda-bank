import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '../stores/useAuthStore';
import { loginSchema, type LoginFormData } from '../lib/validations';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Wallet } from 'lucide-react';

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const login = useAuthStore((state) => state.login);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setLoading(true);
        const success = await login(data.email, data.password);

        if (success) {
            const from = location.state?.from?.pathname || '/dashboard';
            navigate(from, { replace: true });
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex">
            {/* Lado Esquerdo - Branding (Desktop) */}
            <div className="hidden lg:flex lg:w-1/2 bg-dark flex-col justify-center items-center p-12">
                <div className="text-center">
                    <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Wallet className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Onda Finance</h1>
                    <p className="text-gray-400 text-lg max-w-md">
                        Gerencie suas finanças de forma simples, segura e eficiente.
                    </p>
                </div>
            </div>

            {/* Lado Direito - Formulário */}
            <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
                    {/* Logo Mobile */}
                    <div className="flex flex-col items-center mb-8 lg:hidden">
                        <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-4">
                            <Wallet className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">Onda Finance</h1>
                        <p className="text-gray-500 text-sm mt-1">Acesse sua conta</p>
                    </div>

                    {/* Título Desktop */}
                    <div className="hidden lg:block mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Bem-vindo de volta!</h2>
                        <p className="text-gray-500 mt-1">Faça login para continuar</p>
                    </div>

                    {/* Formulário */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <Input
                            label="E-mail"
                            type="email"
                            placeholder="joao@email.com"
                            error={errors.email?.message}
                            {...register('email')}
                        />

                        <Input
                            label="Senha"
                            type="password"
                            placeholder="••••••••"
                            error={errors.password?.message}
                            {...register('password')}
                        />

                        <Button type="submit" className="w-full" isLoading={loading}>
                            Entrar
                        </Button>

                        <div className="text-center">
                            <button
                                type="button"
                                className="text-sm text-gray-500 hover:text-primary transition"
                            >
                                Esqueci minha senha
                            </button>
                        </div>
                    </form>

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <p className="text-center text-sm text-gray-500">
                            Não tem uma conta?{' '}
                            <button className="text-primary font-medium hover:underline">
                                Criar conta
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}