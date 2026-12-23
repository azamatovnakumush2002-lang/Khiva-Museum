import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Icons from "../../components/icons/Icons";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";

const stripHtml = (html = "") =>
    html
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim();

const CollectionPage = () => {
    const { t, i18n } = useTranslation();

    const [collections, setCollections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        async function getCollectionData() {
            try {
                const response = await fetch(
                    "https://api.avazbekdev.uz/api/collection",
                );
                const data = await response.json();
                console.log("malumotlar", data);

                if (isMounted) {
                    setCollections(Array.isArray(data?.data) ? data.data : []);
                }
            } catch (error) {
                console.error("xato", error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        getCollectionData();

        return () => {
            isMounted = false;
        };
    }, []);

    const currentLanguage = i18n.language?.split("-")[0] || "uz";

    return (
        <section className='bg-lightGR'>
            <div className='mx-auto max-w-300 p-5'>
                <Breadcrumb />

                {loading ? (
                    <p className='text-center py-12 text-hLight dark:text-text'>
                        Yuklanmoqda...
                    </p>
                ) : (
                    <div>
                        {collections.map((collection, i) => {
                            const imageUrl = collection.images?.[0]?.url;
                            const title =
                                collection.title?.[currentLanguage] ||
                                collection.title?.uz ||
                                "";
                            const description = stripHtml(
                                collection.description?.[currentLanguage] ||
                                    collection.description?.uz ||
                                    "",
                            );

                            return (
                                <div
                                    key={collection.id ?? i}
                                    className='grid grid-cols-1 lg:grid-cols-3 gap-5 items-start my-10'
                                >
                                    <div className='col-span-1 w-full h-auto'>
                                        {imageUrl && (
                                            <img
                                                src={imageUrl}
                                                alt={title}
                                                className='rounded-lg w-full h-70 lg:w-80 object-cover'
                                            />
                                        )}
                                    </div>

                                    <div className='lg:col-span-2 text-center lg:text-left'>
                                        <h1 className='font-bold text-2xl sm:text-4xl text-hLight dark:text-text'>
                                            {title}
                                        </h1>
                                        <p className='font-medium text-sm sm:text-base text-hLight dark:text-[#d7bf93] py-4 sm:py-7 border-b border-hLight dark:border-[#d7bf93]'>
                                            {description}
                                        </p>
                                        <Link
                                            to={`/collection/${collection.id}`}
                                            className='mx-auto lg:mx-0 max-w-40 flex gap-1 items-center justify-center py-2 px-5 border border-dashed hover:border-double border-hLight dark:border-[#d7bf93] rounded mt-10 transition-all duration-300'
                                        >
                                            <span className='font-semibold text-hLight dark:text-[#d7bf93]'>
                                                {t("buttons.details")}
                                            </span>
                                            {Icons.right}
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default CollectionPage;
