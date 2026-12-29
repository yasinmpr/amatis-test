import heroBg from "../../assets/heroSection.webp";

import { GrDiamond, ImLocation, BiNotepad, GoPeople } from "../common/icon";

function HeroSection() {
    return (
        <section
            className="w-full h-125 flex items-center justify-start bg-cover bg-center relative"
            style={{
                backgroundImage: `url(${heroBg})`,
            }}
        >
            <div className="w-150 px-6 flex flex-col items-center  gap-4">
                <p className="text-xl font-bold text-[#211B17]">
                    خدمات پذیرایی و تشریفات
                </p>
                <h1 className="text-6xl font-bold  text-[#211713] drop-shadow-[0_3px_5px_rgba(180,90,50,0.65)]">
                    مجلس آرا
                </h1>
                <p className="text-lg leading-8 text-gray-600 bg-white rounded-lg">
                    از نمایشگاه تا مراسم رسمی، پذیرایی و تشریفات رویداد شما را
                    با دقت و سلیقه اجرا می‌کنیم.
                </p>
                <div className="flex flex-wrap gap-3 mt-2">
                    <a
                        href="#services"
                        className="rounded-lg bg-orange-500 px-6 py-3 font-bold text-white hover:scale-105"
                    >
                        مشاهده خدمات
                    </a>
                    <a
                        href="tel:02191558829"
                        className="rounded-lg border border-orange-500 bg-white px-6 py-3 font-bold text-orange-500  hover:scale-105"
                    >
                        ارتباط با ما
                    </a>
                </div>
            </div>
            <div className="w-4/5 h-24 flex items-center  bg-white border border-gray-400 absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-lg">
                <div className="w-1/4 h-3/5 flex  justify-center items-center gap-5  ">
                    <BiNotepad className="text-orange-400" size={30} />
                    <div className="flex flex-col items-center">
                        <p className="text-black text-lg font-bold">10+</p>
                        <p className="text-gray-700">سال تجربه</p>
                    </div>
                </div>
                <div className="w-1/4 h-3/5 flex  justify-center items-center gap-5  border-r border-orange-500 ">
                    <GrDiamond className="text-orange-400" size={30} />
                    <div className="flex flex-col items-center">
                        <p className="text-black text-lg font-bold">
                            پذیرایی VIP
                        </p>
                        <p className="text-gray-700">تخصصی</p>
                    </div>
                </div>
                <div className="w-1/4 h-3/5 flex  justify-center items-center gap-5 border-r border-orange-500 ">
                    <GoPeople className="text-orange-400" size={30} />
                    <div className="flex flex-col items-center">
                        <p className="text-black text-lg font-bold">500+</p>
                        <p className="text-gray-700">مراسم برگذار شده</p>
                    </div>
                </div>
                <div className="w-1/4 h-3/5 flex  justify-center items-center gap-5  border-r border-orange-500 ">
                    <ImLocation className="text-orange-400" size={30} />
                    <div className="flex flex-col items-center">
                        <p className="text-black text-lg font-bold">
                            پوشش گسترده
                        </p>
                        <p className="text-gray-700">در سرارسر ایران</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
