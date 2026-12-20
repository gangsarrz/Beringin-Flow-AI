"use client";

interface PaginationBarProps {
    totalItems: number;
    page: number;
    pageSize: number;
    onPageChange: (nextPage: number) => void;
    onPageSizeChange: (nextSize: number) => void;
    pageSizeOptions?: number[];
    className?: string;
}

export function PaginationBar({
    totalItems,
    page,
    pageSize,
    onPageChange,
    onPageSizeChange,
    pageSizeOptions = [4, 5, 10, 20],
    className = "rounded-lg border border-border bg-card px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",
}: PaginationBarProps) {
    if (totalItems === 0) return null;

    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const startIdx = (safePage - 1) * pageSize + 1;
    const endIdx = Math.min(totalItems, safePage * pageSize);

    const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

    return (
        <div className={className}>
            <div className="text-muted-foreground">
                Menampilkan <span className="font-medium text-foreground">{startIdx}–{endIdx}</span>{" "}
                dari <span className="font-medium text-foreground">{totalItems}</span> data
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <span>Per halaman:</span>
                    <select
                        value={pageSize}
                        onChange={(e) => onPageSizeChange(parseInt(e.target.value, 10) || 5)}
                        className="h-7 rounded-md border border-input bg-background px-1.5 text-[11px] font-medium text-foreground"
                    >
                        {pageSizeOptions.map((sz) => (
                            <option key={sz} value={sz}>
                                {sz}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="inline-flex items-center gap-1">
                    <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => onPageChange(safePage - 1)}
                        className="h-7 px-2.5 rounded-md border border-input bg-background hover:bg-accent disabled:opacity-40 text-[11px] font-medium"
                    >
                        Prev
                    </button>

                    {pages.map((p) => {
                        const active = p === safePage;
                        return (
                            <button
                                key={p}
                                type="button"
                                onClick={() => onPageChange(p)}
                                className={`h-7 min-w-[28px] px-2 rounded-md border text-[11px] font-mono font-medium transition-colors ${active
                                        ? "bg-raisin border-raisin text-white font-semibold"
                                        : "bg-white text-[#171826] border-[#E2E2E2] hover:bg-[#F5F5F5]"
                                    }`}
                            >
                                {p}
                            </button>
                        );
                    })}

                    <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => onPageChange(safePage + 1)}
                        className="h-7 px-2.5 rounded-md border border-input bg-background hover:bg-accent disabled:opacity-40 text-[11px] font-medium"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}