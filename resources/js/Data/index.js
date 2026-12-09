import en from './en';
import id from './id';
import ja from './ja';

export const LANGUAGE_REGISTRY = [
    { code: 'id', label: 'ID', name: 'Bahasa Indonesia' },
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'ja', label: 'JA', name: '日本語' },
];

export const SUPPORTED_LOCALES = LANGUAGE_REGISTRY.map((item) => item.code);

const LOCALE_BUNDLES = {
    en,
    id,
    ja,
};

export function getLocaleData(locale) {
    return LOCALE_BUNDLES[locale] ?? LOCALE_BUNDLES.en;
}

export function getHeroExperiences(locale) {
    return getLocaleData(locale).hero.experiences;
}
