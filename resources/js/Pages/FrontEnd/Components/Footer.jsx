import { useLanguage } from '@/Contexts/LanguageContext';

export default function Footer() {
    const { copy } = useLanguage();

    return (
        <footer className="pcinu-footer text-white">
            <div className="pcinu-container pcinu-footer-content py-16 lg:py-20">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                    <div className="md:col-span-5">
                        <a
                            href="#beranda"
                            className="inline-flex flex-col items-start gap-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E4C05E]"
                        >
                            <span className="pcinu-footer-logo">
                                <img
                                    src="/website-resource/images/pcinu-jepang-flag.png"
                                    alt={copy.brand.name}
                                    className="w-40"
                                />
                            </span>
                            <div className="max-w-sm">
                                <p className="text-2xl font-extrabold tracking-tight text-white">
                                    {copy.brand.name}
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-white/75">
                                    {copy.brand.footerTitle}
                                </p>
                            </div>
                        </a>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
                            {copy.footer.copyrightRight}
                        </p>
                    </div>

                    <div className="md:col-span-3">
                        <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#F0D47E]">
                            {copy.footer.followHeading}
                        </h2>
                        <ul className="mt-5 space-y-3">
                            {copy.footer.socials.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="pcinu-footer-link text-base font-semibold"
                                    >
                                        {item.label}
                                        <span aria-hidden="true">↗</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#F0D47E]">
                            {copy.footer.linksHeading}
                        </h2>
                        <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3">
                            <ul className="space-y-2.5">
                                {copy.footer.linksColA.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="pcinu-footer-link text-sm font-medium"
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
                                            className="pcinu-footer-link text-sm font-medium"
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

            <div className="pcinu-footer-bottom py-5 text-sm text-white/70">
                <div className="pcinu-container flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <p>{copy.footer.copyrightLeft}</p>
                    <p className="font-semibold text-white">
                        Developed by{' '}
                        <a
                            href="https://kenjipedia.com"
                            target="_blank"
                            rel="noreferrer"
                            className="underline decoration-[#E4C05E] underline-offset-4 hover:text-[#F0D47E]"
                        >
                            Kenjipedia
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
