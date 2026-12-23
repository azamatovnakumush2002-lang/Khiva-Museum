import { useTranslation } from "react-i18next";
import Icons from "../../components/icons/Icons";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";

const AboutMuseumPage = () => {
    const { t } = useTranslation();
    return (
        <section className='bg-lightGR'>
            <div className='mx-auto max-w-300 px-5'>
                <Breadcrumb />
                <div className=' py-10 grid grid-cols-1 lg:grid-cols-2 gap-5 items-center'>
                    <div className='order-2 lg:order-1'>
                        <h1 className='font-semibold text-2xl sm:text-4xl text-text uppercase'>
                            {t("home.aboutMuseum.title")}
                        </h1>
                        <p className='text-sm sm:text-base text-[#d7bf93] py-4 sm:py-7'>
                            {t("home.aboutMuseum.text")}
                        </p>
                        <Link
                            to={"/gallery"}
                            className='max-w-30 flex items-center gap-2 rounded-full border border-dashed hover:border-text/70 hover:text-text text-[#e8c77e] px-3 py-1 transition duration-300 border-[#e8c77e] text-sm'
                        >
                            {t("header.gallery")}
                            {Icons.right}
                        </Link>
                    </div>
                    <div className='order-1 lg:order-2 w-full'>
                        <img
                            src='/home/xiva-4.webp'
                            className='w-full max-h-130 object-cover rounded-xl'
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
export default AboutMuseumPage;
