import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getLocaleData, LANGUAGE_REGISTRY, SUPPORTED_LOCALES } from '@/Data';

const LanguageContext = createContext(null);
const LANGUAGE_STORAGE_KEY = 'pcinu-osaka-language';
const DEFAULT_LOCALE = 'id';

function getInitialLocale() {
    if (typeof window === 'undefined') {
        return DEFAULT_LOCALE;
    }

    const savedLocale = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (savedLocale && SUPPORTED_LOCALES.includes(savedLocale)) {
        return savedLocale;
    }

    return DEFAULT_LOCALE;
}

export function LanguageProvider({ children }) {
    const [locale, setLocaleState] = useState(getInitialLocale);

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.lang = locale;
        }
    }, [locale]);

    const setLocale = (nextLocale) => {
        if (!SUPPORTED_LOCALES.includes(nextLocale)) {
            throw new Error(`Unsupported locale: ${nextLocale}`);
        }

        if (typeof window !== 'undefined') {
            window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLocale);
        }
        setLocaleState(nextLocale);
    };

    const value = useMemo(() => {
        const copy = getLocaleData(locale);
        return {
            locale,
            setLocale,
            locales: LANGUAGE_REGISTRY,
            copy,
        };
    }, [locale]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (context === null) {
        throw new Error('useLanguage must be used within a LanguageProvider.');
    }

    return context;
}
