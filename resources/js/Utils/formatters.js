const LOCALE_MAP = {
    en: 'en-US',
    id: 'id-ID',
    ja: 'ja-JP',
};

/**
 * Memformat tanggal ISO menjadi string tanggal yang sesuai dengan locale aktif.
 */
export function formatDate(isoDate, locale = 'id') {
    if (!isoDate) return '';
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return isoDate;

    const intlLocale = LOCALE_MAP[locale] ?? 'id-ID';

    return new Intl.DateTimeFormat(intlLocale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(date);
}

/**
 * Menyalin teks ke clipboard dengan fallback aman.
 */
export async function copyText(text) {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
    }

    return false;
}
