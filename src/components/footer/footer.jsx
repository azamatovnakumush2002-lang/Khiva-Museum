import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Icons from "../icons/Icons";
import { OpenMap } from "../buttons/buttons";

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className='bg-primary '>
            <div className='mx-auto max-w-300 py-10 px-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-y-5 items-center lg:items-end justify-between'>
                <div className='items-center text-center justify-center col-span-1 lg:col-span-3'>
                    <Link to='/'>
                        <img
                            src='/header/museum-logo.png'
                            className='h-12 w-12 object-cover mx-auto mb-3'
                        />
                    </Link>
                    <div className='border-t-2 border-text'>
                        <div className='mx-auto w-full text-center justify-center  text-text flex mt-2 mb-5'>
                            {Icons.location}
                            <p className='font-medium text-sm text-text'>
                                {t("footer.locationT")}
                            </p>
                        </div>
                        <OpenMap />
                    </div>
                </div>
                <div className='flex flex-col gap-3 mx-auto col-span-1 lg:col-span-2 items-center sm:items-start'>
                    <Link
                        to={"/"}
                        className='text-text font-semibold flex items-center gap-1'
                    >
                        {Icons.home}
                        {t("header.home")}
                    </Link>
                    <Link
                        to={"/gallery"}
                        className='text-text font-semibold flex items-center gap-2'
                    >
                        {Icons.gallery}
                        {t("header.gallery")}
                    </Link>
                    <Link
                        to={"/collection"}
                        className='text-text font-semibold flex items-center gap-1'
                    >
                        {Icons.collection}
                        {t("header.collection")}
                    </Link>
                </div>
                <div className='flex flex-col gap-3 mx-auto col-span-1 lg:col-span-2 items-center sm:items-start'>
                    <Link
                        to={"/news"}
                        className='text-text font-semibold flex items-center gap-1'
                    >
                        {Icons.news}
                        {t("header.news")}
                    </Link>
                    <Link
                        to={"/about"}
                        className='text-text font-semibold flex items-center gap-1'
                    >
                        {Icons.about}
                        {t("header.about")}
                    </Link>
                    <Link
                        to={"/contact"}
                        className='text-text font-semibold flex items-center gap-1'
                    >
                        {Icons.phone}
                        {t("header.contact")}
                    </Link>
                </div>
                <div className='mx-auto flex items-center gap-3 col-span-1 lg:col-span-2 '>
                    <Link to={""} className='text-text font-medium'>
                        {Icons.instagram}
                    </Link>
                    <Link to={""} className='text-text font-medium'>
                        {Icons.facebook}
                    </Link>
                    <Link to={""} className='text-text font-medium'>
                        {Icons.telegram}
                    </Link>
                    <Link to={""} className='text-text font-medium'>
                        {Icons.youTube}
                    </Link>
                </div>
            </div>
            <div className='border-b border-text'></div>
            <div className='mx-auto max-w-300 px-5 py-2 flex justify-between items-center'>
                <h2 className='text-text font-semibold'>
                    © 2025. All rights reservedDeveloped by
                    <a href='/' className='text-[#eb9b06] uppercase'>
                        Limon.uz
                    </a>
                </h2>
                <Link
                    to={""}
                    className='border border-dashed hover:border-double border-text p-1 rounded'
                >
                    {Icons.top}
                </Link>
            </div>
        </footer>
    );
};
export default Footer;
