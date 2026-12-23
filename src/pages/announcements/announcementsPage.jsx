import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icons from "../../components/icons/Icons";
import { useTranslation } from "react-i18next";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";

const AnnouncementsPage = () => {
    const { t, i18n } = useTranslation();

    const [announcement, setAnnouncement] = useState([]);

    async function getAnnouncementData() {
        try {
            const response = await fetch(
                "https://api.avazbekdev.uz/api/announcement",
            );

            const data = await response.json();
            console.log("malumotlar", data);
            setAnnouncement(data.data);
        } catch (error) {
            console.error("xato", error);
        }
    }

    useEffect(() => {
        getAnnouncementData();
    }, []);

    const currentLanguage = i18n.language;

    return (
        <>
            <section className='bg-lightGR '>
                <div className='mx-auto max-w-300 pb-10 px-5'>
                    <Breadcrumb />
                    <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 my-7'>
                        {announcement?.map((item, i) => (
                            <Link
                                to={`/announcement/${id}`}
                                key={item.id || i}
                                className='border border-text rounded-lg'
                            >
                                <div>
                                    <div className='w-full h-full'>
                                        <img
                                            src={item.images[0]?.url}
                                            className='h-50 w-full object-cover rounded-t-lg'
                                        />
                                    </div>
                                    <div className='relative px-3 h-30 md:h-35'>
                                        <div className='flex justify-between items-center py-2'>
                                            <div className='flex items-center gap-1'>
                                                {Icons.day}
                                                <p className='dark:text-[#d7bf93] text-[10px] text-hLight'>
                                                    {item.createdAt.slice(
                                                        0,
                                                        10,
                                                    )}
                                                </p>
                                            </div>
                                            <div className='flex items-center gap-1'>
                                                {Icons.view}
                                                <p className='dark:text-[#d7bf93] text-[10px] text-hLight'>
                                                    {item.views}
                                                </p>
                                            </div>
                                        </div>
                                        <p className='leading-[120%] text-sm md:text-base text-hLight dark:text-text pb-4 uppercase line-clamp-1'>
                                            {item.title[currentLanguage]}
                                        </p>

                                        <button className='absolute bottom-2 flex px-auto items-center text-center justify-center w-11 h-11 border border-lightGR hover:border-text rounded-full group'>
                                            <span className='transition-transform duration-300 group-hover:-rotate-50'>
                                                {Icons.rightN}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};
export default AnnouncementsPage;
