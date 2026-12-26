'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { api, ApiError } from '@/utils/api';

interface UserItem {
    id: string;
    username: string;
    name: string;
    role: 'owner' | 'kasir' | 'dapur';
    isActive: boolean;
    createdAt: string;
}

export function UsersManagementView() {
    const [users, setUsers] = useState<UserItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<UserItem | null>(null);
    const [username, setUsername] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState<'owner' | 'kasir' | 'dapur'>('kasir');
    const [password, setPassword] = useState('');
    const [saving, setSaving] = useState(false);

    function showToast(type: 'success' | 'error', message: string) {
        setToast({ type, message });
        setTimeout(() => setToast(null), 4000);
    }

    async function fetchUsers() {
        setLoading(true);
        try {
            const res = await api.get<{ users: UserItem[] }>('/api/users');
            setUsers(res.users);
        } catch (err) {
            showToast('error', err instanceof ApiError ? err.message : 'Gagal memuat daftar user');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    function openAddModal() {
        setEditingUser(null);
        setUsername('');
        setName('');
        setRole('kasir');
        setPassword('');
        setModalOpen(true);
    }

    function openEditModal(user: UserItem) {
        setEditingUser(user);
        setUsername(user.username);
        setName(user.name);
        setRole(user.role);
        setPassword('');
        setModalOpen(true);
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setSaving(true);
        try {
            if (editingUser) {
                await api.put(`/api/users/${editingUser.id}`, {
                    name: name.trim(),
                    role,
                    ...(password.trim() ? { password } : {}),
                });
                showToast('success', 'Data user berhasil diperbarui');
            } else {
                await api.post('/api/users', {
                    username: username.trim(),
                    name: name.trim(),
                    role,
                    password,
                });
                showToast('success', 'User baru berhasil ditambahkan');
            }
            setModalOpen(false);
            await fetchUsers();
        } catch (err) {
            showToast('error', err instanceof ApiError ? err.message : 'Gagal menyimpan user');
        } finally {
            setSaving(false);
        }
    }

    async function handleToggleStatus(user: UserItem) {
        try {
            await api.patch(`/api/users/${user.id}/status`, {
                isActive: !user.isActive,
            });
            showToast('success', `User ${user.username} berhasil ${!user.isActive ? 'diaktifkan' : 'dinonaktifkan'}`);
            await fetchUsers();
        } catch (err) {
            showToast('error', err instanceof ApiError ? err.message : 'Gagal mengubah status user');
        }
    }

    async function handleDelete(user: UserItem) {
        if (!confirm(`Hapus user "${user.username}"?`)) return;
        try {
            await api.delete(`/api/users/${user.id}`);
            showToast('success', `User ${user.username} berhasil dihapus`);
            await fetchUsers();
        } catch (err) {
            showToast('error', err instanceof ApiError ? err.message : 'Gagal menghapus user');
        }
    }

    return (
        <div className="space-y-4">
            {toast && (
                <div
                    className={`rounded-md border px-4 py-2.5 text-xs font-medium ${
                        toast.type === 'success'
                            ? 'border-green-200 bg-green-50 text-green-800'
                            : 'border-red-200 bg-red-50 text-red-800'
                    }`}
                >
                    {toast.message}
                </div>
            )}

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-bold text-gray-900">Kelola User</h2>
                    <p className="text-xs text-gray-500">
                        Tambah, ubah, aktif/nonaktifkan, atau hapus akun staf.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={openAddModal}
                    className="rounded-md bg-[#C2410C] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412]"
                >
                    + Tambah User
                </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-border bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-border bg-gray-50 text-xs uppercase text-gray-600">
                        <tr>
                            <th className="px-4 py-3">Username</th>
                            <th className="px-4 py-3">Nama</th>
                            <th className="px-4 py-3">Role</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="px-4 py-6 text-center text-xs text-gray-500">
                                    Memuat data user...
                                </td>
                            </tr>
                        ) : users.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-4 py-6 text-center text-xs text-gray-500">
                                    Belum ada user.
                                </td>
                            </tr>
                        ) : (
                            users.map((u) => (
                                <tr key={u.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-900">{u.username}</td>
                                    <td className="px-4 py-3 text-gray-700">{u.name}</td>
                                    <td className="px-4 py-3">
                                        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium uppercase text-amber-800">
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded px-2 py-0.5 text-xs font-medium ${
                                                u.isActive
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-gray-200 text-gray-600'
                                            }`}
                                        >
                                            {u.isActive ? 'Aktif' : 'Nonaktif'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right space-x-2">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(u)}
                                            className="rounded border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleToggleStatus(u)}
                                            className="rounded border border-amber-300 px-2.5 py-1 text-xs font-medium text-amber-800 hover:bg-amber-50"
                                        >
                                            {u.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(u)}
                                            className="rounded border border-red-300 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
                        <h3 className="mb-4 text-base font-bold text-gray-900">
                            {editingUser ? 'Edit User' : 'Tambah User'}
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-700">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    required
                                    disabled={Boolean(editingUser)}
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100 disabled:text-gray-500"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-700">
                                    Nama
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-700">
                                    Role
                                </label>
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value as 'owner' | 'kasir' | 'dapur')}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                                >
                                    <option value="owner">owner</option>
                                    <option value="kasir">kasir</option>
                                    <option value="dapur">dapur</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-700">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    required={!editingUser}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder={editingUser ? 'Kosongkan jika tidak diubah' : 'Minimal 6 karakter'}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="rounded-md border border-gray-300 px-3.5 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-md bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9A3412] disabled:opacity-60"
                                >
                                    {saving ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
