import { useEffect, useState } from "react";
import $api from "../../services/api";
import { useTranslation } from "react-i18next";
import Icons from "../../components/icons/Icons";

const languages = ["uz", "ru", "en"];

const emptyForm = {
    title: { uz: "", ru: "", en: "" },
    description: { uz: "", ru: "", en: "" },
    content: { uz: "", ru: "", en: "" },
    imageUrl: "",
};

const AdminEmployees = () => {
    const { i18n } = useTranslation();

    const [collection, setCollection] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const [formDataState, setFormDataState] = useState(emptyForm);
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 6;

    const currentLanguage = i18n.resolvedLanguage?.split("-")[0] || "uz";

    const fetchCollections = async () => {
        try {
            const response = await $api.get("/api/admin/employee");
            setCollection(response.data.data || response.data || []);
        } catch (error) {
            console.error("Xatolik yuz berdi:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCollections();
    }, []);

    const resetForm = () => {
        setFormDataState({
            ...emptyForm,
            title: { ...emptyForm.title },
            description: { ...emptyForm.description },
            content: { ...emptyForm.content },
        });

        setSelectedFile(null);
        setCurrentId(null);
    };

    const handleInputChange = (type, lang, value) => {
        setFormDataState((prev) => ({
            ...prev,
            [type]: {
                ...prev[type],
                [lang]: value,
            },
        }));
    };

    const handleOpenAddModal = () => {
        resetForm();
        setIsEditing(false);
        setIsOpen(true);
    };

    const handleOpenEditModal = (item) => {
        setIsEditing(true);
        setCurrentId(item.id);

        setFormDataState({
            title: {
                uz: item.title?.uz || "",
                ru: item.title?.ru || "",
                en: item.title?.en || "",
            },
            description: {
                uz: item.description?.uz || "",
                ru: item.description?.ru || "",
                en: item.description?.en || "",
            },
            content: {
                uz: item.content?.uz || "",
                ru: item.content?.ru || "",
                en: item.content?.en || "",
            },
            imageUrl: item.images?.[0]?.url || "",
        });

        setSelectedFile(null);
        setIsOpen(true);
    };

    const removeHtmlTags = (text) => {
        return (
            text
                ?.replace(/<br\s*\/?>/gi, "\n")
                .replace(/<\/p>/gi, "\n")
                .replace(/<[^>]*>/g, "")
                .trim() || ""
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setUploading(true);

            let finalImageUrl = formDataState.imageUrl;

            if (selectedFile) {
                const formData = new FormData();
                formData.append("file", selectedFile);
                const uploadRes = await $api.post(
                    "/api/admin/upload",
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    },
                );
                console.log("Rasm yuklash javobi:", uploadRes.data);
                const files = uploadRes.data?.files || uploadRes.data;
                const firstFile = Array.isArray(files) ? files[0] : files;
                finalImageUrl =
                    typeof firstFile === "string"
                        ? firstFile
                        : firstFile?.url ||
                          firstFile?.path ||
                          firstFile?.link ||
                          firstFile?.filePath ||
                          firstFile?.name ||
                          uploadRes.data?.data?.url ||
                          uploadRes.data?.url;
            }

            let imagesPayload = undefined;
            if (selectedFile && finalImageUrl) {
                imagesPayload = [
                    {
                        url: finalImageUrl,
                        mainImage: true,
                        isGallery: true,
                    },
                ];
            }

            const collectionPayload = {
                title: formDataState.title,
                description: formDataState.description,
                content: formDataState.content,
            };
            if (imagesPayload) {
                collectionPayload.images = imagesPayload;
            }

            if (isEditing) {
                await $api.patch(
                    `/api/admin/employees/${currentId}`,
                    collectionPayload,
                    {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    },
                );
            } else {
                await $api.post("/api/admin/employees", collectionPayload, {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });
            }
            alert("Kolleksiya muvaffaqiyatli saqlandi!");
            setIsOpen(false);
            resetForm();
            await fetchCollections();
        } catch (error) {
            console.error("Saqlashda xatolik:", error.response?.data || error);
            alert(
                "Ma'lumotni saqlab bo'lmadi: " +
                    (error.response?.data?.error || error.message),
            );
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Haqiqatan ham bu kolleksiyani o'chirmoqchimisiz?"))
            return;
        try {
            await $api.delete(`/api/admin/employees/${id}`);
            const updatedCollection = collection.filter(
                (item) => item.id !== id,
            );
            setCollection(updatedCollection);
            const newTotalPages = Math.ceil(
                updatedCollection.length / itemsPerPage,
            );
            if (currentPage > newTotalPages && currentPage > 1) {
                setCurrentPage(currentPage - 1);
            }
        } catch (error) {
            console.error("O'chirishda xatolik:", error);
            alert("Kolleksiyani o'chirib bo'lmadi.");
        }
    };
    const totalPages = Math.ceil(collection.length / itemsPerPage);
    const currentCollection = collection.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage,
    );
    if (loading) {
        return (
            <div className='flex flex-col items-center justify-center py-24'>
                <div className='w-10 h-10 border-4 border-[#1D5049]/20 border-t-[#1D5049] rounded-full animate-spin' />
                <p className='text-[#1D5049] mt-4 font-medium'>
                    Yuklanmoqda...
                </p>
            </div>
        );
    }

    return (
        <div className=''>
            <div className='flex justify-between items-start mb-7'>
                <h2 className='text-xl sm:text-2xl font-bold text-[#1D5049]'>
                    Xodimlarni boshqarish
                </h2>
                <button
                    onClick={handleOpenAddModal}
                    className='flex items-center gap-2 bg-[#1D5049] hover:bg-[#28665D] text-white  px-2 sm:px-4 sm:py-2.5 rounded-xl shadow-sm transition duration-300'
                >
                    <span className='text-4xl font-medium leading-[60%] mb-2'>
                        +
                    </span>
                    <span className='hidden sm:flex text-sm font-medium'>
                        Xodim qo‘shish
                    </span>
                </button>
            </div>

            <div className='w-full overflow-hidden rounded-xl border border-[#E99A27] shadow-sm'>
                <div className='overflow-x-auto'>
                    <table className='w-full min-w-190 border-collapse'>
                        <thead>
                            <tr className='bg-[#FFFDF9] text-[#252525]'>
                                <th className='px-4 py-3 text-left text-sm font-bold'>
                                    RASM
                                </th>
                                <th className='px-4 py-3 text-left text-sm font-bold'>
                                    F.I.SH
                                </th>
                                <th className='px-4 py-3 text-left text-sm font-bold truncate'>
                                    TUG‘ILGAN KUNI
                                </th>
                                <th className='px-4 py-3 text-left text-sm font-bold'>
                                    LAVOZIMI
                                </th>
                                <th className='px-4 py-3 text-center text-sm font-bold'>
                                    AMALLAR
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentCollection.length > 0 ? (
                                currentCollection.map((item) => (
                                    <tr
                                        key={item.id}
                                        className='border-t border-[#E99A27]/70 hover:bg-[#FFF9EF] transition duration-200'
                                    >
                                        <td className='px-4 py-2'>
                                            {item.images?.[0]?.url ? (
                                                <img
                                                    src={item.images[0].url}
                                                    className='w-10 h-10 rounded-full object-cover border border-gray-200'
                                                />
                                            ) : (
                                                <div className='w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-400'>
                                                    Rasm yo‘q
                                                </div>
                                            )}
                                        </td>
                                        <td className='px-4 py-2'>
                                            <p className='text-sm font-medium text-gray-800'>
                                                {item.fullName || "-"}
                                            </p>
                                        </td>
                                        <td className='px-4 py-2 text-sm text-gray-500 whitespace-nowrap'>
                                            {item.birthDate || "-"}
                                        </td>
                                        <td className='px-4 py-2 text-sm text-gray-700'>
                                            {item.position?.[currentLanguage] ||
                                                item.position?.uz ||
                                                item.position ||
                                                "-"}
                                        </td>
                                        <td className='px-4 py-2'>
                                            <div className='flex items-center justify-center gap-2'>
                                                <button
                                                    onClick={() =>
                                                        handleOpenEditModal(
                                                            item,
                                                        )
                                                    }
                                                    className='flex items-center gap-1.5 px-3 py-2 border border-[#E99A27] text-[#E99A27] hover:bg-[#E99A27] hover:text-white rounded-md text-sm transition duration-300 whitespace-nowrap'
                                                >
                                                    {Icons.edit}
                                                    Tahrirlash
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(item.id)
                                                    }
                                                    className='flex items-center gap-1.5 px-3 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-md text-sm transition duration-300 whitespace-nowrap'
                                                >
                                                    {Icons.basket}
                                                    O'chirish
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan='5'
                                        className='py-12 text-center text-gray-500'
                                    >
                                        Hozircha xodimlar mavjud emas.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {totalPages > 1 && (
                <div className='flex justify-center items-center flex-wrap gap-2 mt-8'>
                    <button
                        onClick={() =>
                            setCurrentPage((prev) => Math.max(prev - 1, 1))
                        }
                        disabled={currentPage === 1}
                        className='px-3 py-2 rounded-lg border border-[#1D5049] text-[#1D5049] text-sm hover:bg-[#1D5049] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition duration-300'
                    >
                        Oldingi
                    </button>
                    {Array.from({ length: totalPages }, (_, index) => (
                        <button
                            key={index + 1}
                            onClick={() => setCurrentPage(index + 1)}
                            className={`w-9 h-9 rounded-lg border text-sm font-medium transition duration-300 ${
                                currentPage === index + 1
                                    ? "bg-[#1D5049] text-white border-[#1D5049]"
                                    : "bg-white text-[#1D5049] border-[#D8DED8] hover:bg-[#E9F0EC]"
                            }`}
                        >
                            {index + 1}
                        </button>
                    ))}
                    <button
                        onClick={() =>
                            setCurrentPage((prev) =>
                                Math.min(prev + 1, totalPages),
                            )
                        }
                        disabled={currentPage === totalPages}
                        className='px-3 py-2 rounded-lg bg-[#1D5049] text-white text-sm hover:bg-[#28665D] disabled:opacity-40 disabled:cursor-not-allowed transition duration-300'
                    >
                        Keyingi
                    </button>
                </div>
            )}

            {isOpen && (
                <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-5'>
                    <div className='bg-white rounded-2xl sm:rounded-3xl w-full max-w-4xl shadow-2xl max-h-[92vh] overflow-y-auto'>
                        <div className='sticky top-0 z-10 bg-white border-b border-[#EEEAE0] px-5 sm:px-7 py-4 flex items-center justify-between'>
                            <div>
                                <h3 className='text-lg sm:text-xl font-bold text-[#1D5049]'>
                                    {isEditing
                                        ? "Kolleksiyani tahrirlash"
                                        : "Yangi kolleksiya qo‘shish"}
                                </h3>

                                <p className='text-xs text-gray-500 mt-1'>
                                    Ma'lumotlarni uch tilda kiriting
                                </p>
                            </div>
                            <button
                                type='button'
                                onClick={() => setIsOpen(false)}
                                className='w-9 h-9 rounded-full bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 flex items-center justify-center text-xl transition'
                            >
                                ×
                            </button>
                        </div>
                        <form
                            onSubmit={handleSubmit}
                            className='p-5 sm:p-7 space-y-6'
                        >
                            <div>
                                <h4 className='text-base font-bold text-[#1D5049] mb-3'>
                                    Kolleksiya sarlavhasi
                                </h4>
                                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                                    {languages.map((lang) => (
                                        <div key={lang}>
                                            <label className='block text-sm font-semibold text-gray-600 mb-2'>
                                                Sarlavha ({lang.toUpperCase()})
                                            </label>
                                            <input
                                                type='text'
                                                required={lang === "uz"}
                                                value={
                                                    formDataState.title[lang]
                                                }
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "title",
                                                        lang,
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder={`Sarlavha (${lang.toUpperCase()})`}
                                                className='w-full p-3 bg-[#FAFAF7] border border-[#DDDCD3] rounded-xl text-sm text-gray-700 outline-none focus:border-[#1D5049] focus:ring-2 focus:ring-[#1D5049]/10 transition'
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className='text-base font-bold text-[#1D5049] mb-3'>
                                    Kolleksiya tavsifi
                                </h4>
                                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                                    {languages.map((lang) => (
                                        <div key={lang}>
                                            <label className='block text-sm font-semibold text-gray-600 mb-2'>
                                                Tavsif ({lang.toUpperCase()})
                                            </label>
                                            <textarea
                                                rows='4'
                                                value={removeHtmlTags(
                                                    formDataState.description[
                                                        lang
                                                    ],
                                                )}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "description",
                                                        lang,
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder={`Tavsif (${lang.toUpperCase()})`}
                                                className='w-full p-3 bg-[#FAFAF7] border border-[#DDDCD3] rounded-xl text-sm text-gray-700 outline-none focus:border-[#1D5049] focus:ring-2 focus:ring-[#1D5049]/10 transition resize-none'
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className='text-base font-bold text-[#1D5049] mb-3'>
                                    Kolleksiya haqida to‘liq ma'lumot
                                </h4>
                                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                                    {languages.map((lang) => (
                                        <div key={lang}>
                                            <label className='block text-sm font-semibold text-gray-600 mb-2'>
                                                Content ({lang.toUpperCase()})
                                            </label>
                                            <textarea
                                                rows='5'
                                                value={removeHtmlTags(
                                                    formDataState.content[lang],
                                                )}
                                                onChange={(e) =>
                                                    handleInputChange(
                                                        "content",
                                                        lang,
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder={`Content (${lang.toUpperCase()})`}
                                                className='w-full p-3 bg-[#FAFAF7] border border-[#DDDCD3] rounded-xl text-sm text-gray-700 outline-none focus:border-[#1D5049] focus:ring-2 focus:ring-[#1D5049]/10 transition resize-none'
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className='text-base font-bold text-[#1D5049] mb-3'>
                                    Kolleksiya rasmi
                                </h4>
                                <div className='border-2 border-dashed border-[#C9D8CF] bg-[#F8FAF7] rounded-2xl p-4 sm:p-5'>
                                    {formDataState.imageUrl &&
                                        !selectedFile && (
                                            <div className='flex items-center gap-3 mb-4'>
                                                <img
                                                    src={formDataState.imageUrl}
                                                    className='w-20 h-20 rounded-xl object-cover'
                                                />
                                                <div>
                                                    <p className='text-sm font-semibold text-[#1D5049]'>
                                                        Mavjud rasm
                                                    </p>
                                                    <p className='text-xs text-gray-500 mt-1'>
                                                        Yangi rasm
                                                        tanlamasangiz, avvalgi
                                                        rasm saqlanadi.
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    <label className='flex flex-col items-center justify-center cursor-pointer py-4'>
                                        <span className='text-3xl text-[#1D5049] mb-2'>
                                            ↑
                                        </span>
                                        <span className='text-sm font-semibold text-[#1D5049]'>
                                            Rasm tanlash
                                        </span>
                                        <span className='text-xs text-gray-400 mt-1'>
                                            PNG, JPG yoki WEBP
                                        </span>
                                        <input
                                            type='file'
                                            accept='image/*'
                                            onChange={(e) =>
                                                setSelectedFile(
                                                    e.target.files[0] || null,
                                                )
                                            }
                                            className='hidden'
                                        />
                                    </label>
                                    {selectedFile && (
                                        <p className='text-sm text-[#1D5049] font-medium text-center mt-2'>
                                            {selectedFile.name}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className='flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-[#EEEAE0]'>
                                <button
                                    type='button'
                                    onClick={() => setIsOpen(false)}
                                    className='px-6 py-2.5 rounded-xl border border-[#1D5049] text-[#1D5049] hover:bg-[#F1F5F1] text-sm font-semibold transition duration-300'
                                >
                                    Bekor qilish
                                </button>
                                <button
                                    type='submit'
                                    disabled={uploading}
                                    className='px-7 py-2.5 rounded-xl bg-[#1D5049] hover:bg-[#28665D] text-white text-sm font-semibold shadow-sm disabled:opacity-50 transition duration-300'
                                >
                                    {uploading
                                        ? "Yuklanmoqda..."
                                        : isEditing
                                          ? "O‘zgarishlarni saqlash"
                                          : "Kolleksiyani saqlash"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
export default AdminEmployees;
