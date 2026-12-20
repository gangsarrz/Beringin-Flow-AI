import type { PaginationResult, PaginationState } from '@/types';

/**
 * Memotong array berdasarkan konfigurasi paginasi secara aman (clamping nomor halaman).
 */
export function paginateItems<T>(
    items: readonly T[],
    pager: PaginationState
): PaginationResult<T> {
    const totalItems = items.length;
    const pageSize = Math.max(1, pager.pageSize);
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(Math.max(1, pager.page), totalPages);

    if (totalItems === 0) {
        return {
            items: [],
            page: safePage,
            pageSize,
            totalItems: 0,
            totalPages: 1,
            startIdx: 0,
            endIdx: 0,
        };
    }

    const startOffset = (safePage - 1) * pageSize;
    const pagedItems = items.slice(startOffset, startOffset + pageSize);

    return {
        items: pagedItems,
        page: safePage,
        pageSize,
        totalItems,
        totalPages,
        startIdx: startOffset + 1,
        endIdx: Math.min(totalItems, startOffset + pageSize),
    };
}