import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import AlertViewport from './Components/AlertViewport';
import BackToTop from './Components/BackToTop';
import ThemeToggle from './Components/ThemeToggle';
import { AlertProvider } from './Contexts/AlertContext';
import { LanguageProvider } from './Contexts/LanguageContext';
import { ThemeProvider } from './Contexts/ThemeContext';

const appName = import.meta.env.VITE_APP_NAME || 'PCINU Osaka';

const pageModules = import.meta.glob([
    './Pages/**/*.jsx',
    '!./Pages/FrontEnd/Components/**',
    '!./Pages/FrontEnd/Contexts/**',
    '!./Pages/FrontEnd/Data/**',
    '!./Pages/FrontEnd/Hooks/**',
    '!./Pages/FrontEnd/Home/Sections/**',
    '!./Pages/BackEnd/Components/**',
    '!./Pages/BackEnd/Contexts/**',
    '!./Pages/BackEnd/Data/**',
    '!./Pages/BackEnd/Hooks/**',
    '!./Pages/BackEnd/Dashboard/Sections/**',
]);

createInertiaApp({
    title: (title) =>
        title.includes(appName) || title.includes('PCINU Osaka')
            ? title
            : `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, pageModules),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <LanguageProvider>
                <AlertProvider>
                    <ThemeProvider>
                        <>
                            <App {...props} />
                            <BackToTop />
                            <ThemeToggle />
                            <AlertViewport />
                        </>
                    </ThemeProvider>
                </AlertProvider>
            </LanguageProvider>,
        );
    },
    progress: {
        color: '#006838',
    },
});
