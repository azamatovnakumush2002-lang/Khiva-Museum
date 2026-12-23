import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Icons from "../../components/icons/Icons";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";

const NewsDetailsPage = () => {
    const { id } = useParams();
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const [newsItem, setNewsItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getSingleNews() {
            try {
                const response = await fetch(
                    "https://api.avazbekdev.uz/api/news",
                );
                const data = await response.json();

                const foundItem = data.data?.find(
                    (item) => String(item.id) === String(id),
                );

                setNewsItem(foundItem || null);
            } catch (error) {
                console.error("Xatolik:", error);
            } finally {
                setLoading(false);
            }
        }

        getSingleNews();
    }, [id]);

    if (loading) {
        return (
            <p className='text-center py-20 text-hLight dark:text-text'>
                Yuklanmoqda...
            </p>
        );
    }

    if (!newsItem) {
        return (
            <p className='text-center py-20 text-hLight dark:text-text'>
                Yangilik topilmadi.
            </p>
        );
    }

    const rawText = newsItem.description?.[currentLanguage] || "";

    const cleanText = rawText.replace(/<[^>]*>/g, "");
    return (
        <section className='bg-lightGR'>
            <div className='mx-auto max-w-300 pb-10 px-5'>
                <Breadcrumb />

                <div>
                    <div className='max-w-3xl mx-auto mt-6'>
                        {newsItem.images?.[0]?.url && (
                            <img
                                src={newsItem.images[0].url}
                                className='w-full max-h-100 object-cover rounded-xl'
                            />
                        )}

                        <div className='flex items-center justify-between px-5 mt-1'>
                            <div className='flex items-center gap-1.5'>
                                {Icons.day}
                                <span className='text-base text-hLight dark:text-[#d7bf93]'>
                                    {newsItem.createdAt?.slice(0, 10)}
                                </span>
                            </div>
                            <div className='flex items-center gap-1.5'>
                                {Icons.view}
                                <span className='text-base text-hLight dark:text-[#d7bf93]'>
                                    {newsItem.views}
                                </span>
                            </div>
                        </div>
                    </div>

                    <h1 className='text-center text-2xl sm:text-4xl font-semibold text-hLight dark:text-text my-4'>
                        {newsItem.title?.[currentLanguage]}
                    </h1>
                    <div className='justify-center flex items-center gap-3 my-5'>
                        <span className='h-px w-30 sm:w-50 bg-[#d7bf93]/70' />
                        <span className='h-3 w-3 rotate-45 border border-[#d7bf93]' />
                        <span className='h-px w-30 sm:w-50 bg-[#d7bf93]/70 ' />
                    </div>
                    <h1 className='text-center text-3xl text-hLight dark:text-text'>
                        {cleanText}
                    </h1>
                </div>
            </div>
        </section>
    );
};

export default NewsDetailsPage;
