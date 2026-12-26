'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/utils/api';

interface LoginResponse {
    token: string;
    user: {
        id: string;
        username: string;
        name: string;
        role: string;
        isActive?: boolean;
    };
}

export default function LoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const data = await api.post<LoginResponse>('/api/auth/login', {
                username: username.trim(),
                password,
            });

            localStorage.setItem('beringin_token', data.token);
            localStorage.setItem('beringin_user', JSON.stringify(data.user));
            router.replace('/');
        } catch (err) {
            if (err instanceof ApiError) {
                setError(err.message);
            } else {
                setError('Gagal terhubung ke server. Coba lagi.');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] p-4">
            <div className="w-full max-w-[400px] rounded-lg border border-border bg-white p-6 shadow-sm">
                <div className="mb-6 text-center">
                    <h1 className="text-lg font-bold text-gray-900">
                        Sate Beringin Pak Mail
                    </h1>
                    <p className="mt-1 text-xs text-gray-500">
                        Masuk ke sistem manajemen pesanan
                    </p>
                </div>

                {error && (
                    <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label
                            htmlFor="username"
                            className="mb-1 block text-xs font-medium text-gray-700"
                        >
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            required
                            autoComplete="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Masukkan username"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C2410C] focus:outline-none focus:ring-1 focus:ring-[#C2410C]"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="mb-1 block text-xs font-medium text-gray-700"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Masukkan password"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C2410C] focus:outline-none focus:ring-1 focus:ring-[#C2410C]"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-md bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>
            </div>
        </div>
    );
}
