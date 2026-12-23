import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Icons from "../../components/icons/Icons";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";

const CollectionDetailsPage = () => {
    const { id } = useParams();
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const [collectionItem, setCollectionItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getSingleCollection() {
            try {
                const response = await fetch(
                    "https://api.avazbekdev.uz/api/collection",
                );
                const data = await response.json();

                const foundItem = data.data?.find(
                    (item) => String(item.id) === String(id),
                );

                setCollectionItem(foundItem || null);
            } catch (error) {
                console.error("Xatolik:", error);
            } finally {
                setLoading(false);
            }
        }

        getSingleCollection();
    }, [id]);

    if (loading) {
        return (
            <p className='text-center py-20 text-hLight dark:text-text'>
                Yuklanmoqda...
            </p>
        );
    }

    if (!collectionItem) {
        return (
            <p className='text-center py-20 text-hLight dark:text-text'>
                Kolleksiya topilmadi.
            </p>
        );
    }

    const rawText =
        collectionItem.description?.[currentLanguage] ||
        collectionItem.content?.[currentLanguage] ||
        "";

    const cleanText = rawText.replace(/<[^>]*>/g, "");
    return (
        <section className='bg-lightGR'>
            <div className='mx-auto max-w-300 pb-10 px-5'>
                <Breadcrumb />

                <div>
                    <div className='max-w-3xl mx-auto mt-6'>
                        {collectionItem.images?.[0]?.url && (
                            <img
                                src={collectionItem.images[0].url}
                                className='w-full h-70 sm:h-80 md:h-90 object-cover rounded-xl'
                            />
                        )}
                        <div className='flex items-center gap-1.5 pl-5'>
                            {Icons.day}
                            <span className='text-base text-hLight dark:text-[#d7bf93]'>
                                {collectionItem.createdAt?.slice(0, 10)}
                            </span>
                        </div>
                    </div>

                    <h1 className='text-center text-3xl sm:text-4xl font-semibold text-hLight dark:text-text mb-4'>
                        {collectionItem.title?.[currentLanguage]}
                    </h1>
                    <div className='justify-center flex items-center gap-3 my-5'>
                        <span className='h-px w-30 sm:w-50 bg-[#d7bf93]/70' />
                        <span className='h-3 w-3 rotate-45 border border-[#d7bf93]' />
                        <span className='h-px w-30 sm:w-50 bg-[#d7bf93]/70 ' />
                    </div>
                    <h1 className='text-center text-2xl sm:text-3xl font-medium text-hLight dark:text-text mb-4'>
                        {cleanText}
                    </h1>
                </div>
            </div>
        </section>
    );
};

export default CollectionDetailsPage;
