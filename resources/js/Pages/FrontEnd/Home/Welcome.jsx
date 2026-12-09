import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { useLanguage } from '@/Contexts/LanguageContext';
import FrontEndLayout from '@/Layouts/FrontEndLayout';
import { useHomepageAnimations } from '@/Pages/FrontEnd/Hooks/useHomepageAnimations';
import ArchiveSection from '@/Pages/FrontEnd/Home/Sections/ArchiveSection';
import CategoriesSection from '@/Pages/FrontEnd/Home/Sections/CategoriesSection';
import DonationSection from '@/Pages/FrontEnd/Home/Sections/DonationSection';
import FellowshipSection from '@/Pages/FrontEnd/Home/Sections/FellowshipSection';
import HeroSection from '@/Pages/FrontEnd/Home/Sections/HeroSection';
import NewsSection from '@/Pages/FrontEnd/Home/Sections/NewsSection';
import RegionsSection from '@/Pages/FrontEnd/Home/Sections/RegionsSection';
import TriptychSection from '@/Pages/FrontEnd/Home/Sections/TriptychSection';

export default function Welcome({ auth, canLogin = false }) {
    const { locale, copy } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');

    useHomepageAnimations(locale);

    return (
        <>
            <Head title={copy.meta.title}>
                <meta name="description" content={copy.meta.description} />
            </Head>

            <FrontEndLayout
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSearchSubmit={setSearchQuery}
                auth={auth}
                canLogin={canLogin}
            >
                <HeroSection />
                <NewsSection />
                <TriptychSection />
                <RegionsSection />
                <FellowshipSection />
                <CategoriesSection />
                <ArchiveSection
                    searchQuery={searchQuery}
                    onClearSearch={() => setSearchQuery('')}
                />
                <DonationSection />
            </FrontEndLayout>
        </>
    );
}
