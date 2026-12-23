import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { TicketButton } from "../../components/buttons/buttons";
import Icons from "../../components/icons/Icons";

const HistorySection = () => {
    const { t } = useTranslation();

    return (
        <section className='relative bg-lightGR py-10 px-5 overflow-hidden'>
            <div className='mx-auto max-w-6xl'>
                <div className='grid grid-cols-1 gap-8 items-center'>
                    <div className='order-2 flex flex-col items-center text-center'>
                        <h1 className='font-semibold text-2xl sm:text-4xl text-text uppercase tracking-wide leading-tight mb-5'>
                            {t("home.aboutMuseum.title")}
                        </h1>
                        <div className='mx-auto w-full max-w-2xl'>
                            <div className='relative overflow-hidden rounded-2xl shadow-xl'>
                                <img
                                    src='/home/xiva-4.webp'
                                    className='w-full h-64 sm:h-80 object-cover transition-transform duration-700 hover:scale-105'
                                />
                                <div className='absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent pointer-events-none' />
                            </div>
                        </div>
                        <div className='flex items-center gap-3 my-5'>
                            <span className='h-px w-50 bg-[#d7bf93]/70' />
                            <span className='h-3 w-3 rotate-45 border border-[#d7bf93]' />
                            <span className='h-px w-50 bg-[#d7bf93]/70 ' />
                        </div>
                        <p className='text-sm sm:text-base text-[#d7bf93] mb-5 max-w-6xl'>
                            {t("home.aboutMuseum.text")}
                        </p>
                        <div className='flex flex-wrap justify-center gap-4 w-full'>
                            <TicketButton />

                            <Link
                                to='/about-museum'
                                className='group flex items-center gap-2 rounded-full border border-[#d7bf93]/60 bg-[#f5e9ce]/10 px-4 py-2 text-sm font-medium text-text transition-all duration-300 hover:border-[#e8c77e] hover:bg-[#e8c77e]/15'
                            >
                                <p>{t("buttons.details")}</p>
                                <span className='transition-transform duration-300 group-hover:translate-x-1'>
                                    {Icons.right}
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HistorySection;
