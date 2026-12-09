import { useEffect } from 'react';

/**
 * Mengaktifkan animasi kemunculan elemen berbasis transform secara ringan saat scroll.
 */
export function useHomepageAnimations(triggerKey) {
    useEffect(() => {
        if (typeof window === 'undefined') return undefined;

        const targets = Array.from(document.querySelectorAll('[data-animate]'));
        if (targets.length === 0) return undefined;

        const prefersReduced =
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced || typeof IntersectionObserver === 'undefined') {
            targets.forEach((el) => el.setAttribute('data-animate', 'visible'));
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.setAttribute('data-animate', 'visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -32px 0px',
            },
        );

        targets.forEach((el) => {
            if (el.getAttribute('data-animate') !== 'visible') {
                observer.observe(el);
            }
        });

        return () => observer.disconnect();
    }, [triggerKey]);
}
