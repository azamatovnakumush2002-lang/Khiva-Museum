import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import Icons from "../../components/icons/Icons";
import { useTranslation } from "react-i18next";

const Hero = () => {
    const { t } = useTranslation();
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const slides = [
        {
            image: "/home/xiva-3.jpg",
            title: t("home.hero.title1"),
        },
        {
            image: "/home/xiva-1.jpg",
            title: t("home.hero.title2"),
        },
        {
            image: "/home/xiva-2.jpg",
            title: t("home.hero.title3"),
        },
    ];
    const handlePrev = () => {
        if (!swiperInstance) return;
        swiperInstance.slidePrev();
    };
    const handleNext = () => {
        if (!swiperInstance) return;
        swiperInstance.slideNext();
    };
    return (
        <div className='bg-lightBG dark:bg-lightGR mx-auto py-6 px-4 sm:px-6'>
            <div className='relative mx-auto max-w-300 rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-primary/60 p-3 sm:p-5 shadow-lg backdrop-blur-sm'>
                <Swiper
                    modules={[EffectFade]}
                    effect='fade'
                    fadeEffect={{ crossFade: true }}
                    speed={550}
                    slidesPerView={1}
                    loop={slides.length > 1}
                    onSwiper={setSwiperInstance}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    className='museum-swiper'
                >
                    {slides.map((slide, idx) => (
                        <SwiperSlide key={slide.image}>
                            <div className='grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch'>
                                <div className='md:col-span-5 px-2  pt-4 pb-2 lg:pb-24 flex flex-col justify-between'>
                                    <div>
                                        <span className='inline-block rounded-full bg-[#C5A66B]/15  px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#9E7E3E] dark:text-[#D6B16D]'>
                                            0{idx + 1} / 0{slides.length}
                                        </span>
                                        <h1 className='mt-4 font-semibold text-2xl lg:text-3xl uppercase text-hLight dark:text-white'>
                                            {slide.title}
                                        </h1>
                                        <div className='mt-4 flex items-center gap-2.5 text-sm sm:text-base text-gray-600 dark:text-gray-300'>
                                            <span className='h-0.5 w-8 rounded-full bg-[#C5A66B]' />
                                            {Icons.location}
                                            <p>{t("home.hero.location")}</p>
                                        </div>
                                    </div>
                                </div>
                                {/* rasmmmmmmmmmmmmmmmmmmm */}
                                <div className='md:col-span-7'>
                                    <div
                                        className='h-72 md:h-90 lg:h-100 w-full rounded-2xl bg-cover bg-center bg-no-repeat shadow-md'
                                        style={{
                                            backgroundImage: `url("${slide.image}")`,
                                        }}
                                    />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                {/* Navigation + Pagination: chap ustun ostida */}
                <div className='mt-4 md:mt-0 md:absolute md:bottom-8 md:left-11 z-20 px-2 sm:px-6 md:px-0'>
                    <div className='flex items-center justify-between md:justify-start gap-6'>
                        <button
                            type='button'
                            onClick={handlePrev}
                            className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 dark:border-[#C5A66B] text-primary dark:text-white transition hover:bg-[#D6B16D] hover:border-[#D6B16D] hover:text-black cursor-pointer'
                            aria-label='Previous slide'
                        >
                            <span className='text-2xl leading-none mb-0.5'>‹</span>
                        </button>
                        {/* Pagination nuqtalari */}
                        <div className='museum-pagination flex items-center gap-2'>
                            {slides.map((_, idx) => (
                                <button
                                    key={idx}
                                    type='button'
                                    onClick={() => swiperInstance?.slideToLoop(idx)}
                                    aria-label={`Go to slide ${idx + 1}`}
                                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                        activeIndex === idx
                                            ? "w-7 bg-[#D6B16D]"
                                            : "w-2.5 bg-primary/30 dark:bg-white/35 hover:bg-[#D6B16D]/70"
                                    }`}
                                />
                            ))}
                        </div>
                        <button
                            type='button'
                            onClick={handleNext}
                            className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 dark:border-[#C5A66B] text-primary dark:text-white transition hover:bg-[#D6B16D] hover:border-[#D6B16D] hover:text-black cursor-pointer'
                            aria-label='Next slide'
                        >
                            <span className='text-2xl leading-none mb-0.5'>›</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Hero;