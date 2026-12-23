import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Icons from "../../components/icons/Icons";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";

const EmployeesPage = () => {
    const { t, i18n } = useTranslation();

    const [employees, setEmployees] = useState([]);

    async function getEmployeesData() {
        try {
            const response = await fetch(
                "https://api.avazbekdev.uz/api/employees",
            );

            const data = await response.json();
            console.log("malumotlar", data);
            setEmployees(data.data);
        } catch (error) {
            console.error("xato", error);
        }
    }

    useEffect(() => {
        getEmployeesData();
    }, []);

    const currentLanguage = i18n.language;
    return (
        <>
            <section className='bg-lightGR '>
                <div className='mx-auto max-w-300 p-5'>
                    <Breadcrumb />
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-7'>
                        {employees?.map((item, i) => (
                            <Link
                                to={""}
                                key={i}
                                className='border border-text rounded-lg'
                            >
                                <div>
                                    <div className='w-full h-full'>
                                        <img
                                            src={item.images[0]?.url}
                                            className='max-h-60 w-full object-cover rounded-t-lg'
                                        />
                                    </div>
                                    <div className='relative px-3 h-40'>
                                        <div className='py-2'>
                                            <div className='flex items-start gap-1'>
                                                {Icons.date}

                                                <span className='text-[#d7bf93] text-base font-semibold'>
                                                    {item.birthDate}
                                                </span>
                                            </div>
                                            <div className='flex items-start gap-1'>
                                                {Icons.position}
                                                <span className='text-[#d7bf93] text-base font-semibold line-clamp-1'>
                                                    {
                                                        item.position[
                                                            currentLanguage
                                                        ]
                                                    }
                                                </span>
                                            </div>
                                            <div className='border-t border-text'>
                                                <h1 className='text-lg font-semibold text-[#d7bf93] leading-[120%] pt-1'>
                                                    {item.fullName}
                                                </h1>
                                            </div>
                                        </div>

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
export default EmployeesPage;
