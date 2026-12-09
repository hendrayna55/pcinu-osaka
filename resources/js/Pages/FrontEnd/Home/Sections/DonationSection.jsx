import { useAlert } from '@/Contexts/AlertContext';
import { useLanguage } from '@/Contexts/LanguageContext';
import { MapPinIcon } from '@/Icons';
import { copyText } from '@/Utils/formatters';

export default function DonationSection() {
    const { copy } = useLanguage();
    const { showAlert } = useAlert();

    const handleCopyAccount = async () => {
        try {
            await copyText(copy.give.accountNumber);
            showAlert(copy.give.copiedMessage, {
                type: 'success',
                title: copy.give.copiedTitle,
            });
        } catch {
            showAlert(copy.give.accountNumber, {
                type: 'info',
                title: copy.give.accountNumberLabel,
            });
        }
    };

    return (
        <section id="donasi" className="pcinu-home-section">
            <div className="pcinu-container">
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12" data-animate>
                    {/* Kolom Kiri: Ajakan & Tombol Pill Hijau */}
                    <div className="lg:col-span-7">
                        <h2 className="pcinu-section-title max-w-xl text-[#14231B] dark:text-white">
                            {copy.give.heading}
                        </h2>
                        <p className="pcinu-body-lg mt-5 max-w-xl text-[#4F5C54] dark:text-[#D5E8DA]">
                            {copy.give.description}
                        </p>
                        <div className="mt-8">
                            <button
                                type="button"
                                onClick={handleCopyAccount}
                                className="pcinu-btn-green"
                            >
                                {copy.give.copyButton}
                            </button>
                        </div>
                    </div>

                    {/* Kolom Kanan: Dua Kartu Stacked (#e5eae3, 0px sudut tajam) */}
                    <div className="space-y-6 lg:col-span-5">
                        {/* Kartu 1: Donasi */}
                        <section className="bg-[#e5eae3] p-6 text-[#14231B] dark:bg-[#18261e] dark:text-white">
                            <h3 className="pcinu-heading-xs text-[#14231B] dark:text-[#E4C05E]">
                                {copy.give.donationCardTitle}
                            </h3>
                            <p className="mt-3 text-[15px] font-bold tracking-wide text-[#006838] dark:text-[#D5E8DA]">
                                {copy.give.bankName}
                            </p>

                            <dl className="mt-4 space-y-3 text-[15px]">
                                <div>
                                    <dt className="text-[13px] text-[#4F5C54] dark:text-[#D5E8DA]">
                                        {copy.give.accountNumberLabel}
                                    </dt>
                                    <dd
                                        onClick={handleCopyAccount}
                                        className="mt-0.5 select-all font-mono text-[24px] font-extrabold tracking-tight text-[#14231B] dark:text-white cursor-pointer"
                                    >
                                        {copy.give.accountNumber}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-[13px] text-[#4F5C54] dark:text-[#D5E8DA]">
                                        {copy.give.accountHolderLabel}
                                    </dt>
                                    <dd className="mt-0.5 font-medium text-[#14231B] dark:text-white">
                                        {copy.give.accountHolder}
                                    </dd>
                                </div>
                            </dl>

                            <p className="mt-4 text-[13px] text-[#4F5C54] dark:text-[#D5E8DA]">
                                {copy.give.accountHint}
                            </p>
                        </section>

                        {/* Kartu 2: Alamat */}
                        <section className="bg-[#e5eae3] p-6 text-[#14231B] dark:bg-[#18261e] dark:text-white">
                            <h3 className="pcinu-heading-xs text-[#14231B] dark:text-[#E4C05E]">
                                {copy.give.addressCardTitle}
                            </h3>

                            <address className="mt-3 not-italic text-[15px] leading-relaxed text-[#14231B] dark:text-[#D5E8DA]">
                                {copy.give.addressLines.map((line) => (
                                    <span key={line} className="block">
                                        {line}
                                    </span>
                                ))}
                            </address>

                            <div className="mt-4">
                                <a
                                    href={copy.give.mapUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="pcinu-editorial-link !text-[15px]"
                                >
                                    <MapPinIcon className="h-4 w-4" />
                                    <span>{copy.give.mapLinkLabel}</span>
                                </a>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </section>
    );
}
