'use client';

import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { CategoryColorKey, CategoryIconKey } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { COLOR_STYLES, ICON_LIBRARY } from '@/data/categories';
import { categoriesApi } from '@/services/apiServices';
import { useAppStore } from '@/store/AppStoreContext';
import { getCategoryVisual } from '@/utils/menu';

const COLOR_LABELS: Record<CategoryColorKey, string> = {
    amber: 'Amber (Hangat)',
    emerald: 'Emerald (Hijau)',
    sky: 'Sky (Biru)',
    violet: 'Violet (Ungu)',
    rose: 'Rose (Merah Muda)',
    zinc: 'Zinc (Netral)',
};

function InlineCategoryIcon({
    icon,
    className = '',
}: {
    icon: CategoryIconKey;
    className?: string;
}) {
    return (
        <span
            aria-hidden="true"
            className={className}
            dangerouslySetInnerHTML={{ __html: ICON_LIBRARY[icon].svg }}
        />
    );
}

export function CategoryManagerModal({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const { categories, dispatch, menuCrudFilter, showToast } = useAppStore();
    const [categoryId, setCategoryId] = useState('');
    const [name, setName] = useState('');
    const [color, setColor] = useState<CategoryColorKey>('amber');
    const [icon, setIcon] = useState<CategoryIconKey>('flame');
    const [categoryToDelete, setCategoryToDelete] = useState<string | null>(
        null
    );
    const [isSubmitting, setIsSubmitting] = useState(false);
    const close = useCallback(() => onClose(), [onClose]);

    useEffect(() => {
        if (!open) return;
        setCategoryId('');
        setName('');
        setColor('amber');
        setIcon('flame');
        setCategoryToDelete(null);
    }, [open]);

    const resetForm = () => {
        setCategoryId('');
        setName('');
        setColor('amber');
        setIcon('flame');
    };

    const editCategory = (id: string) => {
        const category = categories.find((item) => item.id === id);
        if (!category) return;
        setCategoryId(category.id);
        setName(category.name);
        setColor(category.color);
        setIcon(category.icon);
        setCategoryToDelete(null);
    };

    const submitCategory = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmedName = name.trim();
        if (!trimmedName) {
            showToast('Nama kategori wajib diisi.');
            return;
        }
        const duplicate = categories.some(
            (item) =>
                item.id !== categoryId &&
                item.name.toLocaleLowerCase() ===
                    trimmedName.toLocaleLowerCase()
        );
        if (duplicate) {
            showToast('Nama kategori sudah digunakan.');
            return;
        }

        setIsSubmitting(true);
        try {
            if (categoryId) {
                const updated = await categoriesApi.update(categoryId, {
                    name: trimmedName,
                    icon,
                    color,
                });
                dispatch({
                    type: 'SAVE_CATEGORY',
                    values: updated,
                });
                showToast(`Kategori "${trimmedName}" diperbarui.`);
            } else {
                const created = await categoriesApi.create({
                    name: trimmedName,
                    icon,
                    color,
                });
                dispatch({
                    type: 'SET_CATEGORIES',
                    categories: [...categories, created],
                });
                showToast(`Kategori "${trimmedName}" ditambahkan.`);
            }
            resetForm();
        } catch (err) {
            showToast(
                err instanceof Error
                    ? err.message
                    : 'Gagal menyimpan kategori ke server.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const confirmDeleteCategory = async () => {
        if (!categoryToDelete) return;
        if (categories.length <= 1) {
            showToast('Minimal satu kategori harus tersedia.');
            setCategoryToDelete(null);
            return;
        }
        const category = categories.find(
            (item) => item.id === categoryToDelete
        );
        if (!category) return;

        setIsSubmitting(true);
        try {
            await categoriesApi.remove(category.id);
            if (menuCrudFilter === category.name) {
                dispatch({
                    type: 'SET_MENU_CRUD_FILTER',
                    filter: 'ALL',
                });
            }
            dispatch({
                type: 'DELETE_CATEGORY',
                categoryId: category.id,
            });
            if (categoryId === category.id) resetForm();
            setCategoryToDelete(null);
            showToast(`Kategori "${category.name}" dihapus.`);
        } catch (err) {
            showToast(
                err instanceof Error
                    ? err.message
                    : 'Gagal menghapus kategori di server.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const categoryPendingDelete = categories.find(
        (item) => item.id === categoryToDelete
    );
    const fallbackCategory = categories.find(
        (item) => item.id !== categoryToDelete
    );
    const colorKeys = Object.keys(COLOR_STYLES) as CategoryColorKey[];
    const iconEntries = Object.entries(ICON_LIBRARY);

    return (
        <Modal
            open={open}
            onClose={close}
            labelledBy="category-manager-title"
            className="my-auto max-w-lg space-y-5 p-6"
        >
            <div className="flex items-start justify-between">
                <div>
                    <h2
                        id="category-manager-title"
                        className="text-base font-semibold leading-none"
                    >
                        Kelola Kategori &amp; Ikon
                    </h2>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                        Pilih ikon kustom dan warna badge untuk setiap kategori
                        menu.
                    </p>
                </div>
                <button
                    type="button"
                    aria-label="Tutup"
                    onClick={close}
                    className="text-lg leading-none text-muted-foreground hover:text-foreground"
                >
                    &times;
                </button>
            </div>

            <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
                {categories.map((category) => {
                    const visual = getCategoryVisual(
                        category.name,
                        categories
                    );
                    return (
                        <div
                            key={category.id}
                            className="flex items-center justify-between gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs"
                        >
                            <div className="flex min-w-0 items-center gap-2.5">
                                <span
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${visual.boxClass}`}
                                    aria-hidden="true"
                                    dangerouslySetInnerHTML={{
                                        __html: visual.svg,
                                    }}
                                />
                                <span className="truncate font-medium">
                                    {category.name}
                                </span>
                            </div>
                            <div className="flex shrink-0 items-center gap-1">
                                <button
                                    type="button"
                                    onClick={() => editCategory(category.id)}
                                    className="h-7 rounded-md border border-input bg-background px-2.5 text-[11px] font-medium hover:bg-accent"
                                >
                                    Ubah Ikon
                                </button>
                                <button
                                    type="button"
                                    aria-label={`Hapus kategori ${category.name}`}
                                    onClick={() =>
                                        setCategoryToDelete(category.id)
                                    }
                                    className="h-7 rounded-md border border-transparent px-2 text-[11px] font-medium text-destructive hover:bg-destructive hover:text-white"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {categoryPendingDelete && (
                <div className="space-y-2 rounded-md border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                    <p>
                        Hapus kategori <strong>{categoryPendingDelete.name}</strong>?
                        {fallbackCategory
                            ? ` Menu di kategori ini akan dipindahkan ke ${fallbackCategory.name}.`
                            : ''}
                    </p>
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setCategoryToDelete(null)}
                            className="h-8 rounded-md border border-input bg-background px-3 text-[11px] font-medium hover:bg-accent"
                        >
                            Batal
                        </button>
                        <button
                            type="button"
                            disabled={categories.length <= 1}
                            onClick={confirmDeleteCategory}
                            className="h-8 rounded-md bg-destructive px-3 text-[11px] font-medium text-white hover:bg-[#991B1B] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Hapus Kategori
                        </button>
                    </div>
                </div>
            )}

            <form
                onSubmit={submitCategory}
                className="space-y-3.5 rounded-md border border-border bg-muted/30 p-4"
            >
                <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold">
                        {categoryId
                            ? `Edit Kategori: ${categories.find((item) => item.id === categoryId)?.name ?? name}`
                            : 'Tambah Kategori Baru'}
                    </span>
                    {categoryId && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="text-[11px] text-muted-foreground underline hover:text-foreground"
                        >
                            Batal Edit
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                        <label
                            htmlFor="cat-form-name"
                            className="text-[11px] font-medium"
                        >
                            Nama Kategori{' '}
                            <span className="text-destructive">*</span>
                        </label>
                        <input
                            id="cat-form-name"
                            type="text"
                            required
                            value={name}
                            onChange={(event) =>
                                setName(event.currentTarget.value)
                            }
                            placeholder="Contoh: Paket Hemat"
                            className="h-8 w-full rounded-md border border-input bg-background px-2.5 text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>
                    <div className="space-y-1">
                        <label
                            htmlFor="cat-form-color"
                            className="text-[11px] font-medium"
                        >
                            Warna Aksen
                        </label>
                        <select
                            id="cat-form-color"
                            value={color}
                            onChange={(event) => {
                                const selected = colorKeys.find(
                                    (key) => key === event.currentTarget.value
                                );
                                if (selected) setColor(selected);
                            }}
                            className="h-8 w-full rounded-md border border-input bg-background px-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                            {colorKeys.map((key) => (
                                <option key={key} value={key}>
                                    {COLOR_LABELS[key]}
                                </option>
                            ))}
                        </select>
                        <span
                            className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] ${COLOR_STYLES[color].badgeClass}`}
                        >
                            {COLOR_LABELS[color]}
                        </span>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium">
                        Pilih Ikon Kategori
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                        {iconEntries.map(([key, item]) => {
                            const iconKey = key as CategoryIconKey;
                            const selected = iconKey === icon;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    title={item.label}
                                    aria-label={item.label}
                                    aria-pressed={selected}
                                    onClick={() => setIcon(iconKey)}
                                    className={`flex h-9 items-center justify-center rounded-md border transition-all ${
                                        selected
                                            ? 'border-primary bg-primary text-white ring-2 ring-brand'
                                            : 'border-input bg-background text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    <InlineCategoryIcon
                                        icon={iconKey}
                                        className="flex h-4 w-4 items-center justify-center"
                                    />
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex justify-end pt-1">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="h-8 rounded-md bg-primary px-4 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-[#9A3412] active:bg-[#7C2D12] disabled:opacity-50"
                    >
                        {isSubmitting ? 'Menyimpan...' : 'Simpan Kategori'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
