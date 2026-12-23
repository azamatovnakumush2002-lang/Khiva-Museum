import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icons from "../../components/icons/Icons";
import { useTranslation } from "react-i18next";

const GallerySection = () => {
    const { t } = useTranslation();

    const [gallery, setGallery] = useState([]);

    async function getGalleryData() {
        try {
            const response = await fetch(
                "https://api.avazbekdev.uz/api/gallery",
            );

            const data = await response.json();
            console.log("malumotlar", data);
            setGallery(data.data);
        } catch (error) {
            console.error("xato", error);
        }
    }

    useEffect(() => {
        getGalleryData();
    }, []);

    return (
        <>
            <section className='bg-lightGR '>
                <div className='mx-auto max-w-300 pb-10 px-5'>
                    <div className='flex justify-between items-center'>
                        <h1 className='font-semibold text-3xl sm:text-4xl text-text uppercase'>
                            {t("gallery.title")}
                        </h1>
                        <Link
                            to={"/gallery"}
                            className='flex gap-1 rounded-full items-center py-2 px-8 border hover:border-dashed border-double border-[#d7bf93] transition duration-500'
                        >
                            <span className='sm:font-semibold text-sm sm:text-base text-[#d7bf93]'>
                                {t("buttons.details")}
                            </span>
                            {Icons.right}
                        </Link>
                    </div>
                    <div className='flex flex-col sm:flex-row gap-3 mt-5'>
                        {gallery?.slice(0, 6).map((galereya) => (
                            <div
                                key={galereya.id}
                                className='relative overflow-hidden rounded-2xl shadow-md transition-all duration-500 ease-out h-60 sm:h-80 sm:flex-1 hover:sm:flex-[3.5] cursor-pointer group'
                            >
                                <img
                                    src={galereya.url}
                                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
                                />
                                <div className='absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5'></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};
export default GallerySection;
