import type { Category, CategoryVisual, MenuItem } from '@/types';
import { COLOR_STYLES, ICON_LIBRARY } from '@/data';

/**
 * Base path aset menu di Next.js (`public/assets/menu`).
 * Pada prototipe HTML relatifnya adalah `../assets/menu`.
 */
export const MENU_ASSET_BASE_PATH = '/assets/menu';

/**
 * Mengambil ikon SVG & pasangan class warna badge/kotak berdasarkan nama kategori.
 */
export function getCategoryVisual(
    catName: string,
    categories: Category[]
): CategoryVisual {
    const cat = categories.find((c) => c.name === catName) ?? {
        icon: 'tag' as const,
        color: 'zinc' as const,
    };
    const iconObj = ICON_LIBRARY[cat.icon] ?? ICON_LIBRARY.tag;
    const colorObj = COLOR_STYLES[cat.color] ?? COLOR_STYLES.zinc;

    return {
        svg: iconObj.svg,
        boxClass: colorObj.boxClass,
        badgeClass: colorObj.badgeClass,
    };
}

/**
 * Resolusi URL gambar menu dengan logika fallback berbasis kata kunci nama/ID.
 */
export function getMenuImageSource(
    item: Pick<MenuItem, 'id' | 'name' | 'image'>,
    assetBasePath: string = MENU_ASSET_BASE_PATH
): string {
    const currentImage = typeof item.image === 'string' ? item.image : '';
    if (currentImage && !currentImage.startsWith('data:image/svg+xml;utf8,')) {
        return currentImage;
    }

    const normalized = `${item.id || ''} ${item.name || ''}`.toLowerCase();
    if (/\bmnu-01\b|\bsate\b|\bsatai\b|\bpaket\b/.test(normalized)) {
        if (/\bnasi\b/.test(normalized)) return `${assetBasePath}/sate-nasi.webp`;
        if (/\blontong\b/.test(normalized))
            return `${assetBasePath}/sate-lontong.webp`;
        if (/\bvarian\b|\bspesial\b|\bberingin\b/.test(normalized)) {
            return `${assetBasePath}/sate-varian.webp`;
        }
        if (/\bsaja\b|\btanpa\b|\bpaket\b/.test(normalized)) {
            return `${assetBasePath}/sate-saja.webp`;
        }
        return `${assetBasePath}/sate-ayam.webp`;
    }

    if (/\bteh\b/.test(normalized)) {
        return /panas|hangat/.test(normalized)
            ? `${assetBasePath}/teh-panas.webp`
            : `${assetBasePath}/teh-dingin.webp`;
    }

    if (/\bjeruk\b/.test(normalized)) {
        return /panas|hangat/.test(normalized)
            ? `${assetBasePath}/jeruk-panas.webp`
            : `${assetBasePath}/jeruk-dingin.webp`;
    }

    return currentImage;
}

/**
 * Membuat fallback data URI SVG berdasarkan ikon kategori menu.
 */
export function getMenuFallbackImage(
    item: Pick<MenuItem, 'category'>,
    categories: Category[]
): string {
    const vis = getCategoryVisual(item.category, categories);
    const iconMarkup = vis.svg
        .replace(/^[\s\S]*?>/, '')
        .replace(/<\/svg>\s*$/, '')
        .replace(/currentColor/g, '#171826');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#F5F5F5"/><circle cx="160" cy="100" r="52" fill="#FFF2E8"/><g transform="translate(130 70) scale(2.5)" fill="none" stroke="#171826" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${iconMarkup}</g></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Class CSS object-fit seragam untuk gambar kartu menu.
 */
export function getMenuImageFitClass(): string {
    return 'object-contain bg-white';
}