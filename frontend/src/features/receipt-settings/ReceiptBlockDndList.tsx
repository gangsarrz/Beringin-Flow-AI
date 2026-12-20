'use client';

import type { DragEvent } from 'react';
import { RECEIPT_BLOCK_META } from '@/data/receipt';
import { useAppStore } from '@/store/AppStoreContext';
import { reorderReceiptBlocks } from '@/utils/receipt';

export function ReceiptBlockDndList() {
    const { dispatch, draggedReceiptBlockIdx, receiptSettings } =
        useAppStore();
    const blockOrder = receiptSettings.blockOrder;

    const moveBlock = (fromIndex: number, toIndex: number) => {
        const nextBlockOrder = reorderReceiptBlocks(
            blockOrder,
            fromIndex,
            toIndex
        );
        if (nextBlockOrder === blockOrder) return;
        dispatch({
            type: 'UPDATE_RECEIPT_SETTINGS',
            settings: { blockOrder: nextBlockOrder },
        });
    };

    const handleDragStart = (
        event: DragEvent<HTMLDivElement>,
        index: number
    ) => {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', String(index));
        dispatch({
            type: 'SET_DRAGGED_RECEIPT_BLOCK',
            index,
        });
    };

    const handleDrop = (
        event: DragEvent<HTMLDivElement>,
        targetIndex: number
    ) => {
        event.preventDefault();
        if (draggedReceiptBlockIdx !== null) {
            moveBlock(draggedReceiptBlockIdx, targetIndex);
        }
        dispatch({
            type: 'SET_DRAGGED_RECEIPT_BLOCK',
            index: null,
        });
    };

    const finishDrag = () => {
        dispatch({
            type: 'SET_DRAGGED_RECEIPT_BLOCK',
            index: null,
        });
    };

    return (
        <div className="space-y-2 border-t border-border pt-2">
            <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[11px] font-semibold text-foreground">
                    Urutan Blok Teks Nota (Drag & Drop)
                </span>
                <span className="text-[10px] text-muted-foreground">
                    Tarik atau gunakan panah untuk geser posisi
                </span>
            </div>
            <div className="space-y-1.5">
                {blockOrder.map((block, index) => {
                    const meta = RECEIPT_BLOCK_META[block];
                    return (
                        <div
                            key={block}
                            draggable
                            onDragStart={(event) =>
                                handleDragStart(event, index)
                            }
                            onDragOver={(event) => {
                                event.preventDefault();
                                event.dataTransfer.dropEffect = 'move';
                            }}
                            onDrop={(event) => handleDrop(event, index)}
                            onDragEnd={finishDrag}
                            className={`flex cursor-grab select-none items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs transition-colors hover:border-paper active:cursor-grabbing ${
                                draggedReceiptBlockIdx === index
                                    ? 'border-brand opacity-50'
                                    : ''
                            }`}
                        >
                            <div className="flex min-w-0 items-center gap-2.5">
                                <svg
                                    className="h-4 w-4 shrink-0 text-muted-foreground"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M8 6h.01M8 12h.01M8 18h.01M16 6h.01M16 12h.01M16 18h.01"
                                    />
                                </svg>
                                <div className="min-w-0">
                                    <div className="truncate font-medium">
                                        {index + 1}. {meta.label}
                                    </div>
                                    <div className="truncate text-[10px] text-muted-foreground">
                                        {meta.desc}
                                    </div>
                                </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-1">
                                <button
                                    type="button"
                                    title="Geser Naik"
                                    aria-label={`Geser ${meta.label} naik`}
                                    disabled={index === 0}
                                    onClick={() =>
                                        moveBlock(index, index - 1)
                                    }
                                    className="flex h-6 w-6 items-center justify-center rounded border border-input bg-muted/40 text-[11px] hover:bg-accent disabled:opacity-30"
                                >
                                    ↑
                                </button>
                                <button
                                    type="button"
                                    title="Geser Turun"
                                    aria-label={`Geser ${meta.label} turun`}
                                    disabled={index === blockOrder.length - 1}
                                    onClick={() =>
                                        moveBlock(index, index + 1)
                                    }
                                    className="flex h-6 w-6 items-center justify-center rounded border border-input bg-muted/40 text-[11px] hover:bg-accent disabled:opacity-30"
                                >
                                    ↓
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
