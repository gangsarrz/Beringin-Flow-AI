'use client';

import { ROLE_OPTIONS } from '@/data/presets';
import type { UserRole } from '@/types';
import { useAppStore } from '@/store/AppStoreContext';

function isUserRole(value: string): value is UserRole {
    return ROLE_OPTIONS.some((option) => option.role === value);
}

export function RoleSwitcher() {
    const { currentRole, dispatch, showToast } = useAppStore();
    const activeOption = ROLE_OPTIONS.find((option) => option.role === currentRole);

    return (
        <div className="flex items-center gap-1.5">
            <span className="hidden items-center rounded-md bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground sm:inline-flex">
                {currentRole}
            </span>
            <select
                id="role-switcher"
                aria-label="Ganti Peran"
                value={currentRole}
                onChange={(event) => {
                    const role = event.currentTarget.value;
                    if (!isUserRole(role)) return;
                    dispatch({ type: 'SWITCH_ROLE', role });
                    showToast(`Peran dialihkan ke ${role}`);
                }}
                className="h-8 cursor-pointer rounded-md border border-input bg-background px-2.5 text-xs font-medium text-foreground shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
                {ROLE_OPTIONS.map((option) => (
                    <option key={option.role} value={option.role}>
                        {option.switcherLabel}
                    </option>
                ))}
            </select>
            <span className="sr-only">{activeOption?.title ?? currentRole}</span>
        </div>
    );
}
