'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { MenuFormValues, MenuItem } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { useAppStore } from '@/store/AppStoreContext';
import { getMenuFallbackImage, getMenuImageSource } from '@/utils/menu';
import { formatThousands, parseThousands } from '@/utils/curency';

interface MenuFormModalProps {
    open: boolean;
    menuItem: MenuItem | null;
    onClose: () => void;
}

export function MenuFormModal({
    open,
    menuItem,
    onClose,
}: MenuFormModalProps) {
    const { categories, dispatch, showToast } = useAppStore();
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [unit, setUnit] = useState('porsi');
    const [price, setPrice] = useState('');
    const [step, setStep] = useState('1');
    const [available, setAvailable] = useState(true);
    const [image, setImage] = useState('');

    useEffect(() => {
        if (!open) return;
        setName(menuItem?.name ?? '');
        setCategory(
            menuItem?.category ?? categories[0]?.name ?? ''
        );
        setUnit(menuItem?.unit ?? 'porsi');
        setPrice(menuItem ? formatThousands(menuItem.price) : '');
        setStep(String(menuItem?.step ?? 1));
        setAvailable(menuItem?.available ?? true);
        setImage(menuItem?.image ?? '');
    }, [categories, menuItem, open]);

    const fallbackImage = getMenuFallbackImage(
        { category: category || categories[0]?.name || '' },
        categories
    );
    const previewImage = menuItem
        ? getMenuImageSource({
              id: menuItem.id,
              name: menuItem.name,
              image: image || menuItem.image,
          }) || fallbackImage
        : image || fallbackImage;

    const handleClose = useCallback(() => {
        onClose();
    }, [onClose]);

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            showToast('Pilih file gambar yang valid.');
            event.currentTarget.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result !== 'string') {
                showToast('Foto menu tidak dapat dibaca.');
                return;
            }
            setImage(reader.result);
        };
        reader.onerror = () => {
            showToast('Gagal membaca foto menu. Silakan pilih file lain.');
        };
        reader.readAsDataURL(file);
    };

    const submitMenu = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmedName = name.trim();
        const trimmedUnit = unit.trim();
        const parsedPrice = parseThousands(price);
        const parsedStep = Number.parseInt(step, 10);

        if (!trimmedName || !trimmedUnit || !category) {
            showToast('Nama, kategori, dan satuan menu wajib diisi.');
            return;
        }
        if (parsedPrice <= 0) {
            showToast('Harga satuan harus lebih dari Rp 0.');
            return;
        }
        if (!Number.isInteger(parsedStep) || parsedStep < 1) {
            showToast('Kelipatan tombol harus berupa angka minimal 1.');
            return;
        }

        const values: MenuFormValues = {
            ...(menuItem ? { id: menuItem.id } : {}),
            name: trimmedName,
            category,
            unit: trimmedUnit,
            price: parsedPrice,
            step: parsedStep,
            available,
            ...(image ? { image } : {}),
        };
        dispatch({ type: 'SAVE_MENU_ITEM', values });
        showToast(
            menuItem
                ? `Menu ${trimmedName} diperbarui.`
                : `Menu baru ${trimmedName} ditambahkan.`
        );
        handleClose();
    };

    return (
        <Modal
            open={open}
            onClose={handleClose}
            labelledBy="menu-modal-title"
            className="my-auto max-w-md space-y-4 p-6"
        >
            <div className="flex items-start justify-between">
                <div>
                    <h2
                        id="menu-modal-title"
                        className="text-base font-semibold leading-none"
                    >
                        {menuItem
                            ? `Edit Menu (${menuItem.id})`
                            : 'Tambah Menu Baru'}
                    </h2>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                        Lengkapi detail item menu untuk ditampilkan pada katalog
                        transaksi.
                    </p>
                </div>
                <button
                    type="button"
                    aria-label="Tutup"
                    onClick={handleClose}
                    className="text-lg leading-none text-muted-foreground hover:text-foreground"
                >
                    &times;
                </button>
            </div>

            <form onSubmit={submitMenu} className="space-y-3.5">
                <div className="space-y-1.5">
                    <label className="text-xs font-medium">
                        Foto Menu (Opsional)
                    </label>
                    <img
                        src={previewImage}
                        onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = fallbackImage;
                        }}
                        alt={`Pratinjau ${name || 'foto menu'}`}
                        className="h-32 w-full rounded-md border border-border bg-cultured object-cover"
                    />
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                    />
                    <p className="text-[11px] text-muted-foreground">
                        Foto lokal opsional; jika tidak dipilih, ilustrasi menu
                        otomatis digunakan.
                    </p>
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="menu-form-name"
                        className="text-xs font-medium"
                    >
                        Nama Item Menu <span className="text-destructive">*</span>
                    </label>
                    <input
                        id="menu-form-name"
                        type="text"
                        required
                        value={name}
                        onChange={(event) => setName(event.currentTarget.value)}
                        placeholder="Contoh: Es Teh Manis / Tahu Bacem"
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <label
                            htmlFor="menu-form-category"
                            className="text-xs font-medium"
                        >
                            Kategori <span className="text-destructive">*</span>
                        </label>
                        <select
                            id="menu-form-category"
                            required
                            value={category}
                            onChange={(event) =>
                                setCategory(event.currentTarget.value)
                            }
                            className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                            {categories.map((item) => (
                                <option key={item.id} value={item.name}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label
                            htmlFor="menu-form-unit"
                            className="text-xs font-medium"
                        >
                            Satuan <span className="text-destructive">*</span>
                        </label>
                        <input
                            id="menu-form-unit"
                            type="text"
                            required
                            value={unit}
                            onChange={(event) => setUnit(event.currentTarget.value)}
                            placeholder="tusuk / gelas / bungkus"
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <label
                            htmlFor="menu-form-price"
                            className="text-xs font-medium"
                        >
                            Harga Satuan (Rp){' '}
                            <span className="text-destructive">*</span>
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-2 text-xs font-medium text-muted-foreground">
                                Rp
                            </span>
                            <input
                                id="menu-form-price"
                                type="text"
                                inputMode="numeric"
                                required
                                value={price}
                                onChange={(event) =>
                                    setPrice(
                                        formatThousands(
                                            event.currentTarget.value
                                        )
                                    )
                                }
                                placeholder="4.000"
                                className="h-9 w-full rounded-md border border-input bg-background pl-8 pr-3 font-mono text-sm font-semibold shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label
                            htmlFor="menu-form-step"
                            className="text-xs font-medium"
                        >
                            Kelipatan Tombol (+/-)
                        </label>
                        <input
                            id="menu-form-step"
                            type="number"
                            min="1"
                            step="1"
                            required
                            value={step}
                            onChange={(event) => setStep(event.currentTarget.value)}
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-md border border-border bg-muted/30 p-3">
                    <div>
                        <div className="text-xs font-medium">
                            Status Ketersediaan Stok
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                            Tampilkan menu di form pemesanan
                        </div>
                    </div>
                    <input
                        type="checkbox"
                        checked={available}
                        onChange={(event) =>
                            setAvailable(event.currentTarget.checked)
                        }
                        aria-label="Menu tersedia"
                        className="h-4 w-4 cursor-pointer rounded border-input accent-brand"
                    />
                </div>

                <div className="flex justify-end gap-2 border-t border-border pt-3">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        className="h-9 rounded-md bg-primary px-4 text-xs font-medium text-white hover:bg-[#9A3412] active:bg-[#7C2D12]"
                    >
                        Simpan Menu
                    </button>
                </div>
            </form>
        </Modal>
    );
}
