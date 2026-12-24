'use client';

import { useCallback, useEffect, useState } from 'react';
import type { MenuItem } from '@/types';
import { categoriesApi, menusApi } from '@/services/apiServices';
import { PaginationBar } from '@/components/ui/PaginationBar';
import { useAppStore } from '@/store/AppStoreContext';
import { selectCatalogMenuItems } from '@/store/selectors';
import { getRolePermissions } from '@/utils/badges';
import {
    getCategoryVisual,
    getMenuFallbackImage,
    getMenuImageFitClass,
    getMenuImageSource,
} from '@/utils/menu';
import { formatRupiah } from '@/utils/curency';
import { paginateItems } from '@/utils/pagination';
import { CategoryManagerModal } from './CategoryManagerModal';
import { DeleteMenuModal } from './DeleteMenuModal';
import { MenuFormModal } from './MenuFormModal';

export function MenuCrudView() {
    const store = useAppStore();
    const {
        categories,
        currentRole,
        dispatch,
        menuCrudFilter,
        menuItems,
        pagination,
        showToast,
    } = store;
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        let isMounted = true;
        Promise.all([
            menusApi.list(),
            categoriesApi.list(),
        ])
            .then(([menusData, categoriesData]) => {
                if (!isMounted) return;
                if (Array.isArray(menusData)) {
                    dispatch({ type: 'SET_MENUS', menuItems: menusData });
                }
                if (Array.isArray(categoriesData)) {
                    dispatch({ type: 'SET_CATEGORIES', categories: categoriesData });
                }
            })
            .catch(() => {
                if (!isMounted) return;
                dispatch({ type: 'SET_MENUS', menuItems: [] });
                dispatch({ type: 'SET_CATEGORIES', categories: [] });
            });
        return () => {
            isMounted = false;
        };
    }, [dispatch]);
    const [isMenuFormOpen, setIsMenuFormOpen] = useState(false);
    const [menuToEdit, setMenuToEdit] = useState<MenuItem | null>(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [menuToDelete, setMenuToDelete] = useState<MenuItem | null>(null);
    const [isCategoryManagerOpen, setIsCategoryManagerOpen] = useState(false);
    const canAccessMenuCrud =
        getRolePermissions(currentRole).canAccessMenuCrud;
    const filteredItems = selectCatalogMenuItems(store, searchQuery);
    const pageResult = paginateItems(filteredItems, pagination.menu);
    const activeCatalogCount = menuItems.filter(
        (item) => !item.internal
    ).length;

    const closeMenuForm = useCallback(() => {
        setIsMenuFormOpen(false);
        setMenuToEdit(null);
    }, []);
    const closeDelete = useCallback(() => {
        setIsDeleteOpen(false);
        setMenuToDelete(null);
    }, []);
    const closeCategoryManager = useCallback(() => {
        setIsCategoryManagerOpen(false);
    }, []);

    const openMenuForm = (menuItem: MenuItem | null = null) => {
        setMenuToEdit(menuItem);
        setIsMenuFormOpen(true);
    };

    const openDelete = (menuItem: MenuItem) => {
        if (menuItem.internal) {
            showToast('Item menu internal tidak dapat dihapus dari katalog.');
            return;
        }
        setMenuToDelete(menuItem);
        setIsDeleteOpen(true);
    };

    if (!canAccessMenuCrud) return null;

    return (
        <div className="space-y-6">
            <section className="rounded-lg border border-border bg-card text-card-foreground shadow-2xs">
                <header className="flex flex-col justify-between gap-3 border-b border-border p-6 pb-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <h2 className="text-base font-semibold tracking-tight">
                                Katalog &amp; Manajemen Menu (CRUD)
                            </h2>
                            <span className="rounded-full border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground">
                                {activeCatalogCount} Item
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Kelola daftar menu serta ikon kategori. Perubahan
                            langsung tersinkronisasi ke form kasir &amp;
                            pratinjau WA.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                        <button
                            type="button"
                            onClick={() => setIsCategoryManagerOpen(true)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-input bg-background px-3.5 text-xs font-medium shadow-2xs transition-colors hover:bg-accent"
                        >
                            <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                                />
                            </svg>
                            Kelola Kategori
                        </button>
                        <button
                            type="button"
                            onClick={() => openMenuForm()}
                            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-4 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-[#9A3412] active:bg-[#7C2D12]"
                        >
                            <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 4v16m8-8H4"
                                />
                            </svg>
                            Tambah Menu Baru
                        </button>
                    </div>
                </header>

                <div className="flex flex-col justify-between gap-3 border-b border-border bg-muted/20 p-4 px-6 md:flex-row md:items-center">
                    <div className="inline-flex flex-wrap items-center gap-1.5">
                        {['ALL', ...categories.map((category) => category.name)].map(
                            (category) => {
                                const active = menuCrudFilter === category;
                                const visual =
                                    category === 'ALL'
                                        ? null
                                        : getCategoryVisual(category, categories);
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() =>
                                            dispatch({
                                                type: 'SET_MENU_CRUD_FILTER',
                                                filter: category,
                                            })
                                        }
                                        className={`inline-flex h-7 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                                            active
                                                ? 'border-success bg-success text-white'
                                                : 'border-[#E2E2E2] bg-white text-[#171826] hover:bg-[#F5F5F5]'
                                        }`}
                                    >
                                        {visual && (
                                            <span
                                                aria-hidden="true"
                                                className="inline-flex h-3.5 w-3.5 items-center justify-center [&>svg]:h-3.5 [&>svg]:w-3.5"
                                                dangerouslySetInnerHTML={{
                                                    __html: visual.svg,
                                                }}
                                            />
                                        )}
                                        {category === 'ALL'
                                            ? 'Semua Kategori'
                                            : category}
                                    </button>
                                );
                            }
                        )}
                    </div>
                    <div className="relative w-full md:w-64">
                        <svg
                            className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) => {
                                setSearchQuery(event.currentTarget.value);
                                dispatch({
                                    type: 'SET_PAGE',
                                    key: 'menu',
                                    page: 1,
                                });
                            }}
                            placeholder="Cari nama menu atau kode..."
                            aria-label="Cari nama menu atau kode"
                            className="h-8 w-full rounded-md border border-input bg-background pl-8 pr-3 text-xs shadow-2xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
                    {pageResult.items.length === 0 ? (
                        <div className="col-span-full py-8 text-center text-xs text-muted-foreground">
                            Tidak ada item menu ditemukan.
                        </div>
                    ) : (
                        pageResult.items.map((item) => {
                            const visual = getCategoryVisual(
                                item.category,
                                categories
                            );
                            const fallbackImage = getMenuFallbackImage(
                                item,
                                categories
                            );
                            const imageSource =
                                getMenuImageSource(item) || fallbackImage;
                            return (
                                <article
                                    key={item.id}
                                    className="flex flex-col gap-3 rounded-md border border-border bg-card p-3"
                                >
                                    <img
                                        src={imageSource}
                                        onError={(event) => {
                                            event.currentTarget.onerror = null;
                                            event.currentTarget.src =
                                                fallbackImage;
                                        }}
                                        alt={item.name}
                                        className={`h-36 w-full aspect-[16/10] rounded-md ${getMenuImageFitClass()}`}
                                    />
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                                                {item.id}
                                            </span>
                                            <span
                                                className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${visual.badgeClass}`}
                                            >
                                                {item.category}
                                            </span>
                                        </div>
                                        <div className="mt-1.5 font-semibold text-foreground">
                                            {item.name}
                                        </div>
                                        <div className="mt-0.5 text-[11px] text-muted-foreground">
                                            Kelipatan {item.step} {item.unit}
                                        </div>
                                        <div className="mt-1 font-mono text-sm font-semibold tabular-nums">
                                            {formatRupiah(item.price)}{' '}
                                            <span className="text-xs font-normal text-muted-foreground">
                                                / {item.unit}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                dispatch({
                                                    type: 'TOGGLE_MENU_AVAILABILITY',
                                                    menuId: item.id,
                                                });
                                                showToast(
                                                    `Stok ${item.name}: ${item.available ? 'Habis' : 'Tersedia'}`
                                                );
                                            }}
                                            className={`min-h-[44px] rounded-md border px-3 text-[11px] font-medium text-white transition-colors ${
                                                item.available
                                                    ? 'border-[#077D1F] bg-[#077D1F] hover:bg-[#066519]'
                                                    : 'border-[#B91C1C] bg-[#B91C1C] hover:bg-[#991B1B]'
                                            }`}
                                        >
                                            {item.available ? 'Tersedia' : 'Habis'}
                                        </button>
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => openMenuForm(item)}
                                                className="min-h-[44px] rounded-md border border-input bg-background px-3 text-[11px] font-medium hover:bg-accent"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => openDelete(item)}
                                                className="min-h-[44px] rounded-md bg-[#B91C1C] px-3 text-[11px] font-medium text-white hover:bg-[#991B1B] active:bg-[#7F1D1D]"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })
                    )}
                </div>

                <PaginationBar
                    result={pageResult}
                    onPageChange={(page) =>
                        dispatch({
                            type: 'SET_PAGE',
                            key: 'menu',
                            page,
                        })
                    }
                    onPageSizeChange={(pageSize) =>
                        dispatch({
                            type: 'SET_PAGE_SIZE',
                            key: 'menu',
                            pageSize,
                        })
                    }
                    className="flex flex-col justify-between gap-3 border-t border-border bg-muted/20 px-6 py-3 text-xs sm:flex-row sm:items-center"
                />
            </section>

            <MenuFormModal
                open={isMenuFormOpen}
                menuItem={menuToEdit}
                onClose={closeMenuForm}
            />
            <DeleteMenuModal
                open={isDeleteOpen}
                menuItem={menuToDelete}
                onClose={closeDelete}
            />
            <CategoryManagerModal
                open={isCategoryManagerOpen}
                onClose={closeCategoryManager}
            />
        </div>
    );
}
