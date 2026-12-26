'use client';

import type { ChangeEvent } from 'react';
import { getMenuFallbackImage, getMenuImageFitClass, getMenuImageSource, getCategoryVisual } from '@/utils/menu';
import { formatRupiah } from '@/utils/curency';
import { useAppStore } from '@/store/AppStoreContext';

export function OrderMenuGrid() {
    const { categories, menuItems, onsiteCart, onsiteCatFilter, dispatch } =
        useAppStore();
    const visibleItems = menuItems.filter(
        (item) =>
            !item.internal &&
            item.available &&
            (onsiteCatFilter === 'ALL' || item.category === onsiteCatFilter)
    );
    const categoryFilters = [
        'ALL',
        ...categories.map((category) => category.name),
    ];

    const updateQuantity = (
        event: ChangeEvent<HTMLInputElement>,
        menuId: string
    ) => {
        const quantity = Number.parseInt(event.currentTarget.value, 10);
        dispatch({
            type: 'SET_ONSITE_CART_ITEM',
            menuId,
            quantity: Number.isFinite(quantity) ? Math.max(0, quantity) : 0,
        });
    };

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-medium text-foreground">
                    Pilih Item Menu
                </label>
                <div className="inline-flex flex-wrap gap-1">
                    {categoryFilters.map((category) => {
                        const active = onsiteCatFilter === category;
                        return (
                            <button
                                key={category}
                                type="button"
                                onClick={() =>
                                    dispatch({
                                        type: 'SET_ONSITE_CATEGORY_FILTER',
                                        filter: category,
                                    })
                                }
                                className={`h-6 rounded border px-2 text-[11px] font-medium transition-colors ${
                                    active
                                        ? 'border-success bg-success text-white'
                                        : 'border-[#E2E2E2] bg-white text-[#171826] hover:bg-[#F5F5F5]'
                                }`}
                            >
                                {category === 'ALL' ? 'Semua' : category}
                            </button>
                        );
                    })}
                </div>
            </div>

            {visibleItems.length === 0 ? (
                <div className="rounded-md border border-dashed border-border bg-muted/20 p-6 text-center text-xs text-muted-foreground">
                    Tidak ada menu aktif pada kategori ini.
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {visibleItems.map((item) => {
                        const quantity = onsiteCart[item.id] ?? 0;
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
                            <div
                                key={item.id}
                                data-menu-card
                                className={`flex flex-col gap-3 rounded-md p-3 transition-colors ${
                                    quantity > 0
                                        ? 'border-2 border-[#077D1F] bg-[#F0FDF4]'
                                        : 'border border-border bg-card'
                                }`}
                            >
                                <img
                                    src={imageSource}
                                    onError={(event) => {
                                        event.currentTarget.onerror = null;
                                        event.currentTarget.src = fallbackImage;
                                    }}
                                    alt={item.name}
                                    className={`h-28 w-full aspect-[16/10] overflow-hidden rounded-md sm:h-32 ${getMenuImageFitClass()}`}
                                />
                                <div className="min-w-0 flex-1">
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-medium ${visual.badgeClass}`}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="inline-flex h-3 w-3 items-center justify-center"
                                            dangerouslySetInnerHTML={{
                                                __html: visual.svg,
                                            }}
                                        />
                                        {item.category}
                                    </span>
                                    <div className="mt-1.5 truncate text-xs font-semibold">
                                        {item.name}
                                    </div>
                                    <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                                        {formatRupiah(item.price)} / {item.unit}
                                    </div>
                                </div>
                                <div className="mt-auto flex items-center justify-between gap-2">
                                    <span className="text-[10px] font-medium text-muted-foreground">
                                        Jumlah
                                    </span>
                                    <div className="flex shrink-0 items-center gap-1">
                                        <button
                                            type="button"
                                            aria-label={`Kurangi ${item.name}`}
                                            onClick={() =>
                                                dispatch({
                                                    type: 'DECREMENT_ONSITE_CART_ITEM',
                                                    menuId: item.id,
                                                    amount: item.step,
                                                })
                                            }
                                            className="h-7 w-7 rounded-md border border-input bg-background text-xs font-bold hover:bg-accent"
                                        >
                                            −
                                        </button>
                                        <input
                                            type="number"
                                            min="0"
                                            step={item.step}
                                            value={quantity}
                                            onChange={(event) =>
                                                updateQuantity(event, item.id)
                                            }
                                            aria-label={`Jumlah ${item.name}`}
                                            className="h-7 w-12 rounded-md border border-input bg-background text-center font-mono text-xs font-semibold"
                                        />
                                        <button
                                            type="button"
                                            aria-label={`Tambah ${item.name}`}
                                            onClick={() =>
                                                dispatch({
                                                    type: 'INCREMENT_ONSITE_CART_ITEM',
                                                    menuId: item.id,
                                                    amount: item.step,
                                                })
                                            }
                                            className="h-7 w-7 rounded-md border border-input bg-background text-xs font-bold hover:bg-accent"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
