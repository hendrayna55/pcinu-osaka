import { useLanguage } from '@/Contexts/LanguageContext';
import { PcinuEmblem } from '@/Icons';

export default function Footer() {
    const { copy } = useLanguage();

    return (
        <footer className="mt-24 bg-[#006838] text-white dark:bg-[#005C28] lg:mt-40">
            <div className="pcinu-container py-16">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                    {/* Kolom 1: Brand Emblem & Nama Cabang */}
                    <div className="md:col-span-5">
                        <a
                            href="#beranda"
                            className="inline-flex items-center gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E4C05E]"
                        >
                            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white p-1.5">
                                <PcinuEmblem className="h-11 w-11" />
                            </span>
                            <div>
                                <p className="text-[20px] font-extrabold tracking-tight text-white">
                                    {copy.brand.name}
                                </p>
                                <p className="text-[14px] text-[#D5E8DA]">
                                    {copy.brand.footerTitle}
                                </p>
                            </div>
                        </a>

                        {/* Notasi Warna Resmi NU */}
                        <div className="mt-6 flex flex-wrap items-center gap-2 text-[12px] text-[#D5E8DA]">
                            <span className="inline-flex items-center gap-1.5">
                                <span className="h-3 w-3 border border-white/60 bg-[#FFFFFF]" />
                                Putih #FFFFFF
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="h-3 w-3 border border-white/60 bg-[#006838]" />
                                Hijau #006838
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="h-3 w-3 border border-white/60 bg-[#E4C05E]" />
                                Emas #E4C05E
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="h-3 w-3 border border-white/60 bg-[#8B5E3C]" />
                                Cokelat #8B5E3C
                            </span>
                        </div>
                    </div>

                    {/* Kolom 2: Ikuti kami */}
                    <div className="md:col-span-3">
                        <h2 className="pcinu-heading-xs text-[#D5E8DA]">
                            {copy.footer.followHeading}
                        </h2>
                        <ul className="mt-4 space-y-2.5">
                            {copy.footer.socials.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-block text-[17px] font-medium text-white underline-offset-4 hover:underline"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Kolom 3: Tautan (2 sub-kolom) */}
                    <div className="md:col-span-4">
                        <h2 className="pcinu-heading-xs text-[#D5E8DA]">
                            {copy.footer.linksHeading}
                        </h2>
                        <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5">
                            <ul className="space-y-2.5">
                                {copy.footer.linksColA.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="inline-block text-[17px] font-medium text-white underline-offset-4 hover:underline"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <ul className="space-y-2.5">
                                {copy.footer.linksColB.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="inline-block text-[17px] font-medium text-white underline-offset-4 hover:underline"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="bg-[#00471F] py-4 text-[14px] text-[#D5E8DA]">
                <div className="pcinu-container flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <p>{copy.footer.copyrightLeft}</p>
                    <p>{copy.footer.copyrightRight}</p>
                </div>
            </div>
        </footer>
    );
}
