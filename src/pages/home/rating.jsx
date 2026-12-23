import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { RateIcons } from "../../i18n/locales/rateIcons";

const CountUp = ({ value, start, duration = 2000 }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const rawStr = String(value ?? "");
    const match = rawStr.match(/^([^\d]*)([\d\s.,]+)(.*)$/);
    const prefix = match ? match[1] : "";
    const suffix = match ? match[3] : "";
    const targetNumber = match
        ? Number(match[2].replace(/[\s,]/g, "")) || 0
        : 0;
    const hasSpaces = match ? /\s/.test(match[2]) : false;

    useEffect(() => {
        if (!start) return;
        let startTime = null;
        let frameId;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(eased * targetNumber);
            setDisplayValue(current);

            if (progress < 1) {
                frameId = requestAnimationFrame(animate);
            } else {
                setDisplayValue(targetNumber);
            }
        };

        frameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frameId);
    }, [start, targetNumber, duration]);

    const formatted = hasSpaces
        ? displayValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")
        : displayValue;

    return (
        <>
            {prefix}
            {formatted}
            {suffix}
        </>
    );
};

const RatingSection = () => {
    const { t } = useTranslation();
    const rates = t("home.rate", { returnObjects: true });
    const sectionRef = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.unobserve(element);
                }
            },
            { threshold: 0.3 },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className='bg-lightGR mx-auto py-12 sm:py-16 transition-colors duration-300'
        >
            <div className='mx-4 sm:mx-6 lg:mx-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-3xl border border-[#e8c77e]/70 bg-lightGR shadow-lg shadow-text/50'>
                {Array.isArray(rates) &&
                    rates.map((item) => {
                        const matchingIcon = RateIcons.find(
                            (icon) => icon.id === item.id,
                        );

                        return (
                            <div
                                key={item.id}
                                className='group flex w-full flex-col items-center justify-center px-5 py-8 sm:px-6 sm:py-10 text-center border-b border-text/40 last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(even)]:border-r-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-r lg:[&:nth-child(odd)]:border-r lg:[&:nth-child(even)]:border-r lg:[&:nth-child(4n)]:border-r-0 transition-colors duration-300 hover:bg-[#28645a]'
                            >
                                <div className='flex h-16 w-16 items-center justify-center rounded-full border shadow-sm transition-all duration-300 group-hover:scale-110 border-[#e8c77e] bg-[#153b36] text-[#e8c77e] group-hover:bg-[#e8c77e] group-hover:text-[#153b36]'>
                                    {matchingIcon?.icon && (
                                        <matchingIcon.icon />
                                    )}
                                </div>

                                <h2 className='mt-5 min-h-14 flex items-center justify-center text-base sm:text-lg font-medium leading-relaxed text-[#e8c77e] transition-colors duration-300'>
                                    {item.title}
                                </h2>

                                <p className='mt-2 text-3xl sm:text-4xl font-bold tracking-wide text-[#e8c77e]'>
                                    <CountUp
                                        value={item.rate}
                                        start={inView}
                                        duration={2000}
                                    />
                                </p>
                            </div>
                        );
                    })}
            </div>
        </section>
    );
};

export default RatingSection;
