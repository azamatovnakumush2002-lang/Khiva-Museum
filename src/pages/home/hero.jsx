import { useEffect, useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import Icons from "../../components/icons/Icons";
import { useTranslation } from "react-i18next";

const SLIDE_IMAGES = [
    "/home/xiva-1.jpg",
    "/home/xiva-2.jpg",
    "/home/xiva-3.jpg",
];

const Hero = () => {
    const { t } = useTranslation();
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const slides = useMemo(
        () => [
            { image: SLIDE_IMAGES[1], title: t("home.hero.title2") },
            { image: SLIDE_IMAGES[0], title: t("home.hero.title3") },
            { image: SLIDE_IMAGES[2], title: t("home.hero.title1") },
        ],
        [t],
    );

    useEffect(() => {
        if (slides.length <= 1) return;

        const timer = setInterval(() => {
            const nextIdx = (activeIndex + 1) % slides.length;
            if (swiperInstance) {
                swiperInstance.slideToLoop(nextIdx);
            } else {
                setActiveIndex(nextIdx);
            }
        }, 6500);

        return () => clearInterval(timer);
    }, [activeIndex, slides.length, swiperInstance]);

    const goTo = (idx) => {
        const normalized = (idx + slides.length) % slides.length;
        setActiveIndex(normalized);
        swiperInstance?.slideToLoop(normalized);
    };

    return (
        <div className='bg-lightGR mx-auto py-6 px-4 sm:px-6'>
            <div className='relative mx-auto max-w-300 rounded-3xl border border-text/40 bg-primary/60 p-3 sm:p-5 shadow-lg backdrop-blur-sm'>
                <Swiper
                    modules={[EffectFade]}
                    effect='fade'
                    fadeEffect={{ crossFade: true }}
                    speed={700}
                    slidesPerView={1}
                    loop={slides.length > 1}
                    onSwiper={setSwiperInstance}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    className='museum-swiper'
                >
                    {slides.map((slide, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <SwiperSlide key={slide.image}>
                                <div className='grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch'>
                                    <div className='md:col-span-5 px-2 pt-4 pb-2 lg:pb-24 flex flex-col justify-between'>
                                        <div>
                                            <span className='inline-block rounded-full bg-[#C5A66B]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#D6B16D]'>
                                                0{idx + 1} / 0{slides.length}
                                            </span>
                                            <h1 className='mt-4 font-semibold text-2xl lg:text-3xl uppercase text-text'>
                                                {slide.title}
                                            </h1>
                                            <div className='mt-4 flex items-center gap-2.5 text-sm sm:text-base text-text/80'>
                                                <span className='h-0.5 w-8 rounded-full bg-[#C5A66B]' />
                                                {Icons.location}
                                                <p>{t("home.hero.location")}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='md:col-span-7 rounded-2xl overflow-hidden'>
                                        <div className='relative h-72 md:h-90 lg:h-100 w-full overflow-hidden rounded-xl shadow-md'>
                                            <img
                                                key={
                                                    isActive
                                                        ? `active-${idx}-${activeIndex}`
                                                        : `idle-${idx}`
                                                }
                                                src={slide.image}
                                                alt={
                                                    slide.title ||
                                                    `Slide ${idx + 1}`
                                                }
                                                className={`h-full w-full object-cover will-change-transform ${
                                                    isActive
                                                        ? idx % 2 === 0
                                                            ? "animate-ken-burns"
                                                            : "animate-ken-burns-alt"
                                                        : ""
                                                }`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

                <div className='mt-4 md:mt-0 md:absolute md:bottom-8 md:left-11 z-20 px-2 sm:px-6 md:px-0'>
                    <div className='flex items-center justify-between md:justify-start gap-6'>
                        <button
                            type='button'
                            onClick={() => goTo(activeIndex - 1)}
                            className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A66B] text-white transition hover:bg-[#D6B16D] hover:border-[#D6B16D] hover:text-black cursor-pointer'
                            aria-label='Previous slide'
                        >
                            <span className='text-2xl leading-none mb-0.5'>
                                ‹
                            </span>
                        </button>
                        <div className='museum-pagination flex items-center gap-2'>
                            {slides.map((_, idx) => (
                                <button
                                    key={idx}
                                    type='button'
                                    onClick={() => goTo(idx)}
                                    aria-label={`Go to slide ${idx + 1}`}
                                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                        activeIndex === idx
                                            ? "w-7 bg-[#D6B16D]"
                                            : "w-2.5 bg-white/35 hover:bg-[#D6B16D]/70"
                                    }`}
                                />
                            ))}
                        </div>
                        <button
                            type='button'
                            onClick={() => goTo(activeIndex + 1)}
                            className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A66B] text-white transition hover:bg-[#D6B16D] hover:border-[#D6B16D] hover:text-black cursor-pointer'
                            aria-label='Next slide'
                        >
                            <span className='text-2xl leading-none mb-0.5'>
                                ›
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
