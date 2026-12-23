import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icons from "../../components/icons/Icons";
import { useTranslation } from "react-i18next";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";

const GalleryPage = () => {
    const { t } = useTranslation();

    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null);

    async function getGalleryData() {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(
                "https://api.avazbekdev.uz/api/gallery",
            );

            if (!response.ok) {
                throw new Error(`Server xatosi: ${response.status}`);
            }

            const data = await response.json();
            setGallery(data.data || []);
        } catch (err) {
            console.error("xato", err);
            setError("Galereya rasmlarini yuklashda muammo yuz berdi.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getGalleryData();
    }, []);

    useEffect(() => {
        if (selectedIndex === null) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") setSelectedIndex(null);
            if (e.key === "ArrowLeft") {
                setSelectedIndex((prev) =>
                    prev === null
                        ? null
                        : (prev - 1 + gallery.length) % gallery.length,
                );
            }
            if (e.key === "ArrowRight") {
                setSelectedIndex((prev) =>
                    prev === null ? null : (prev + 1) % gallery.length,
                );
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedIndex, gallery.length]);

    const activeItem = selectedIndex !== null ? gallery[selectedIndex] : null;

    const handlePrev = (e) => {
        e.stopPropagation();
        setSelectedIndex(
            (prev) => (prev - 1 + gallery.length) % gallery.length,
        );
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) => (prev + 1) % gallery.length);
    };

    return (
        <section className='bg-lightGR'>
            <div className='mx-auto max-w-300 px-5'>
                <Breadcrumb />
                {/* Skeletonnnnnnnnnnnnnnnnnnn */}
                {loading && (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-55 gap-4 my-10'>
                        {[...Array(5)].map((_, idx) => (
                            <div
                                key={idx}
                                className={`rounded-2xl bg-black/10 dark:bg-white/5 animate-pulse ${
                                    idx === 0
                                        ? "sm:col-span-2 sm:row-span-2"
                                        : idx === 3
                                          ? "lg:col-span-2"
                                          : ""
                                }`}
                            />
                        ))}
                    </div>
                )}
                {/* 2. Xatolik holati */}
                {!loading && error && (
                    <div className='mt-10 p-8 rounded-2xl border border-red-400/30 bg-red-500/5 text-center max-w-md mx-auto'>
                        <p className='text-red-400 font-medium mb-4'>{error}</p>
                        <button
                            type='button'
                            onClick={getGalleryData}
                            className='px-5 py-2 rounded-xl bg-[#d7bf93] text-black font-semibold text-sm hover:opacity-90 transition cursor-pointer'
                        >
                            Qayta urinish
                        </button>
                    </div>
                )}
                {/* 3. Bento Grid Galereya */}
                {!loading && !error && (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-55 gap-4 py-10'>
                        {gallery?.map((galereya, index) => (
                            <button
                                type='button'
                                key={galereya.id || index}
                                onClick={() => setSelectedIndex(index)}
                                className={`relative overflow-hidden rounded-2xl border border-hLight/15 dark:border-white/10 shadow-md cursor-pointer group text-left ${
                                    index === 0
                                        ? "sm:col-span-2 sm:row-span-2"
                                        : index === 3
                                          ? "lg:col-span-2"
                                          : ""
                                }`}
                            >
                                <img
                                    src={galereya.url}
                                    alt={`Gallery ${index + 1}`}
                                    className='w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110'
                                />
                                <div className='absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-between p-5'>
                                    <span className='w-9 h-9 rounded-full bg-[#d7bf93] text-black flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-transform duration-300 font-bold'>
                                        ⤢
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* 4. Kattalashtirilgan rasm modali (Lightbox) */}
            {activeItem && (
                <div
                    onClick={() => setSelectedIndex(null)}
                    className='fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8'
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className='relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center'
                    >
                        {/* Yopish tugmasi */}
                        <button
                            type='button'
                            onClick={() => setSelectedIndex(null)}
                            aria-label='Yopish'
                            className='absolute -top-12 right-0 sm:top-3 sm:right-3 z-10 w-10 h-10 rounded-full bg-black/70 text-white border border-white/20 hover:bg-[#d7bf93] hover:text-black transition flex items-center justify-center cursor-pointer text-lg'
                        >
                            ✕
                        </button>

                        {/* Oldingi rasmga o'tish */}
                        {gallery.length > 1 && (
                            <button
                                type='button'
                                onClick={handlePrev}
                                aria-label='Oldingi rasm'
                                className='absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/70 text-white border border-white/20 hover:bg-[#d7bf93] hover:text-black transition flex items-center justify-center cursor-pointer text-2xl'
                            >
                                ‹
                            </button>
                        )}

                        {/* Katta ko'rinishdagi rasm */}
                        <img
                            src={activeItem.url}
                            alt={`Gallery ${selectedIndex + 1}`}
                            className='max-h-[82vh] max-w-full w-auto object-contain rounded-2xl shadow-2xl border border-white/10'
                        />

                        {/* Keyingi rasmga o'tish */}
                        {gallery.length > 1 && (
                            <button
                                type='button'
                                onClick={handleNext}
                                aria-label='Keyingi rasm'
                                className='absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/70 text-white border border-white/20 hover:bg-[#d7bf93] hover:text-black transition flex items-center justify-center cursor-pointer text-2xl'
                            >
                                ›
                            </button>
                        )}

                        {/* Rasm hisoblagichi */}
                        <div className='mt-3 px-3.5 py-1 rounded-full bg-black/60 border border-white/10 text-xs sm:text-sm text-[#d7bf93] font-medium tracking-wider'>
                            {selectedIndex + 1} / {gallery.length}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default GalleryPage;
