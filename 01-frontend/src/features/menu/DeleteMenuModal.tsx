'use client';

import { useCallback } from 'react';
import type { MenuItem } from '@/types';
import { LEGACY_MENU_ID_SET } from '@/data/menu';
import { Modal } from '@/components/ui/Modal';
import { useAppStore } from '@/store/AppStoreContext';

interface DeleteMenuModalProps {
    open: boolean;
    menuItem: MenuItem | null;
    onClose: () => void;
}

export function DeleteMenuModal({
    open,
    menuItem,
    onClose,
}: DeleteMenuModalProps) {
    const { dispatch, showToast } = useAppStore();
    const close = useCallback(() => onClose(), [onClose]);
    const protectedItem =
        menuItem?.internal === true ||
        (menuItem ? LEGACY_MENU_ID_SET.has(menuItem.id) : false);

    if (!menuItem || protectedItem) return null;

    const confirmDelete = () => {
        dispatch({ type: 'DELETE_MENU_ITEM', menuId: menuItem.id });
        close();
        showToast('Item menu dihapus.');
    };

    return (
        <Modal
            open={open}
            onClose={close}
            labelledBy="delete-menu-title"
            className="max-w-sm space-y-4 p-6"
        >
            <div className="space-y-1.5">
                <h2
                    id="delete-menu-title"
                    className="text-base font-semibold leading-none"
                >
                    Hapus Item Menu?
                </h2>
                <p className="text-xs leading-relaxed text-muted-foreground">
                    Anda yakin ingin menghapus{' '}
                    <strong className="text-foreground">{menuItem.name}</strong>{' '}
                    dari katalog? Tindakan ini tidak akan menghapus riwayat
                    transaksi lama.
                </p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
                <button
                    type="button"
                    onClick={close}
                    className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent"
                >
                    Batal
                </button>
                <button
                    type="button"
                    onClick={confirmDelete}
                    className="h-9 rounded-md bg-destructive px-4 text-xs font-medium text-white hover:bg-[#991B1B] active:bg-[#7F1D1D]"
                >
                    Ya, Hapus Menu
                </button>
            </div>
        </Modal>
    );
}
