import { useState } from "react";
import { IoAdd, FaMinus } from "../common/icon";
import faq from "../../assets/faq.webp";
const questions = [
    {
        question: "خدمات پذیرایی نمایشگاهی مجلس آرا شامل چه مواردی است؟",
        answer: "مجلس آرا خدمات پذیرایی نمایشگاهی را متناسب با نوع رویداد، تعداد مهمانان و فضای برگزاری ارائه می‌دهد. این خدمات می‌تواند شامل پذیرایی گرم و سرد، سرو غذا، نوشیدنی، فینگرفود و تأمین نیروی پذیرایی باشد.",
    },
    {
        question:
            "کافه بار نمایشگاهی مجلس آرا برای چه رویدادهایی قابل اجرا است؟",
        answer: "کافه بار و نوشیدنی مجلس آرا برای نمایشگاه‌ها، همایش‌ها، رویدادهای سازمانی و مراسم مختلف قابل اجراست و منوی نوشیدنی و نحوه ارائه خدمات بر اساس نوع رویداد و نیاز مجموعه برنامه‌ریزی می‌شود.",
    },
    {
        question:
            "خدمات فینگرفود مجلس آرا برای پذیرایی نمایشگاهی چگونه انجام می‌شود؟",
        answer: "مجلس آرا با ارائه فینگرفودهای متنوع و مناسب رویداد، امکان پذیرایی شیک و سریع از مهمانان نمایشگاه‌ها و مراسم را فراهم می‌کند. انتخاب منو بر اساس تعداد مهمانان، نوع رویداد و زمان پذیرایی انجام می‌شود.",
    },
    {
        question: "کترینگ نمایشگاهی مجلس آرا چه خدماتی ارائه می‌دهد؟",
        answer: "خدمات غذا و کترینگ مجلس آرا شامل برنامه‌ریزی منو، تهیه و آماده‌سازی غذا و هماهنگی فرآیند سرو برای نمایشگاه‌ها، همایش‌ها و رویدادهای سازمانی است. منو و شیوه اجرا متناسب با تعداد مهمانان و شرایط هر پروژه تعیین می‌شود.",
    },
    {
        question:
            "خدمات فینگرفود مجلس آرا برای پذیرایی نمایشگاهی چگونه انجام می‌شود؟",
        answer: "مجلس آرا با ارائه فینگرفودهای متنوع و مناسب رویداد، امکان پذیرایی شیک و سریع از مهمانان نمایشگاه‌ها و مراسم را فراهم می‌کند. انتخاب منو بر اساس تعداد مهمانان، نوع رویداد و زمان پذیرایی انجام می‌شود.",
    },
    {
        question:
            "خدمات فینگرفود مجلس آرا برای پذیرایی نمایشگاهی چگونه انجام می‌شود؟",
        answer: "مجلس آرا با ارائه فینگرفودهای متنوع و مناسب رویداد، امکان پذیرایی شیک و سریع از مهمانان نمایشگاه‌ها و مراسم را فراهم می‌کند. انتخاب منو بر اساس تعداد مهمانان، نوع رویداد و زمان پذیرایی انجام می‌شود.",
    },
];

function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleItem = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div
            className="w-full h-125 flex flex-col justify-center items-center "
            style={{ backgroundImage: `url(${faq})`, backgroundSize: "cover" }}
        >
            {questions.map((item, index) => (
                <div key={index} className="w-3xl overflow-hidden">
                    <button
                        onClick={() => toggleItem(index)}
                        className="w-full flex items-center gap-2 p-5 text-right  border"
                    >
                        {openIndex !== index && (
                            <IoAdd className="w-10" size={25} />
                        )}
                        {openIndex === index && (
                            <FaMinus className="w-10" size={20} />
                        )}
                        <span className="font-bold">{item.question}</span>
                    </button>

                    <div
                        className={`border border-y-0 grid transition-all duration-300 ${
                            openIndex === index
                                ? "grid-rows-[1fr]"
                                : "grid-rows-[0fr]"
                        }`}
                    >
                        <div className="overflow-hidden">
                            <p className="mx-5 my-5 p-2 text-white bg-gray-900 rounded-2xl leading-8">
                                {item.answer}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default FAQ;
