import Navigation from '@/Pages/FrontEnd/Components/Navigation';
import Footer from '@/Pages/FrontEnd/Components/Footer';

export default function FrontEndLayout({
    children,
    searchQuery = '',
    onSearchChange,
    onSearchSubmit,
    auth,
    canLogin = false,
}) {
    return (
        <div className="pcinu-page min-h-screen flex flex-col">
            <Navigation
                searchQuery={searchQuery}
                onSearchChange={onSearchChange}
                onSearchSubmit={onSearchSubmit}
                auth={auth}
                canLogin={canLogin}
            />
            <main id="main-content" className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}
