import { useEffect, useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';

export default function BackToTop() {
    const { locale } = useLanguage();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY > 420);

        updateVisibility();
        window.addEventListener('scroll', updateVisibility, { passive: true });
        return () => window.removeEventListener('scroll', updateVisibility);
    }, []);

    const labels = {
        id: 'Kembali ke atas',
        en: 'Back to top',
        ja: 'ページの先頭へ戻る',
    };

    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={labels[locale]}
            aria-hidden={!visible}
            className={`pcinu-float-control fixed bottom-[5.25rem] right-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full transition duration-300 sm:right-6 ${
                visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
            }`}
            tabIndex={visible ? 0 : -1}
        >
            <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="m18 15-6-6-6 6" />
            </svg>
        </button>
    );
}
