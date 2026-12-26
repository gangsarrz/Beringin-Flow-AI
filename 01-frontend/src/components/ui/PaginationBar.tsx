'use client';

import type { PaginationResult } from '@/types';
import { PAGE_SIZE_OPTIONS } from '@/data/presets';

interface PaginationBarProps<T> {
    result: PaginationResult<T>;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    className?: string;
}

export function PaginationBar<T>({
    result,
    onPageChange,
    onPageSizeChange,
    className = 'rounded-lg border border-border bg-card px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs',
}: PaginationBarProps<T>) {
    if (result.totalItems === 0) return null;

    const pages = Array.from({ length: result.totalPages }, (_, index) => index + 1);

    return (
        <div className={className}>
            <div className="text-muted-foreground">
                Menampilkan{' '}
                <span className="font-medium text-foreground">
                    {result.startIdx}–{result.endIdx}
                </span>{' '}
                dari{' '}
                <span className="font-medium text-foreground">
                    {result.totalItems}
                </span>{' '}
                data
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <span>Per halaman:</span>
                    <select
                        aria-label="Jumlah data per halaman"
                        value={result.pageSize}
                        onChange={(event) =>
                            onPageSizeChange(Number(event.currentTarget.value))
                        }
                        className="h-7 rounded-md border border-input bg-background px-1.5 text-[11px] font-medium text-foreground"
                    >
                        {PAGE_SIZE_OPTIONS.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </label>

                <div className="flex items-center gap-1" aria-label="Navigasi halaman">
                    <button
                        type="button"
                        disabled={result.page <= 1}
                        onClick={() => onPageChange(result.page - 1)}
                        className="h-7 rounded-md border border-input bg-background px-2.5 text-[11px] font-medium hover:bg-accent disabled:opacity-40"
                    >
                        Prev
                    </button>
                    {pages.map((page) => {
                        const active = page === result.page;
                        return (
                            <button
                                key={page}
                                type="button"
                                aria-current={active ? 'page' : undefined}
                                onClick={() => onPageChange(page)}
                                className={`h-7 min-w-[28px] rounded-md border px-2 font-mono text-[11px] font-medium transition-colors ${
                                    active
                                        ? 'border-raisin bg-raisin font-semibold text-white'
                                        : 'border-[#E2E2E2] bg-white text-[#171826] hover:bg-[#F5F5F5]'
                                }`}
                            >
                                {page}
                            </button>
                        );
                    })}
                    <button
                        type="button"
                        disabled={result.page >= result.totalPages}
                        onClick={() => onPageChange(result.page + 1)}
                        className="h-7 rounded-md border border-input bg-background px-2.5 text-[11px] font-medium hover:bg-accent disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
