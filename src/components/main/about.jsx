import aboutImage from "../../assets/about.webp";

function About() {
    return (
        <section
            id="about"
            className="w-full h-125 px-24  grid grid-cols-2 items-center gap-10"
        >
            <div className="w-full flex flex-col items-start pr-10 gap-4">
                <h2 className=" text-4xl font-bold border-b-3 border-orange-500 rounded-2xl px-5 py-3 shadow-lg shadow-gray-500/60">
                    درباره مجلس آرا
                </h2>
                <p className="text-xl font-bold">
                    جزئیات حرفه‌ای، تجربه‌ای ماندگار
                </p>
                <p className="leading-8 text-lg text-gray-900">
                    مجلس آرا ارائه‌دهنده مجموعه‌ای از
                    <p className=" inline px-1 leading-8 text-black text-xl font-bold">
                        خدمات پذیرایی، کترینگ، تشریفات و خدمات نمایشگاهی
                    </p>
                    است. از کافه‌بار و فینگرفود گرفته تا تأمین نیروی انسانی، گل
                    و تاج گل و غرفه‌سازی، تلاش می‌کنیم تمام جزئیات رویداد شما با
                    <p className="inline px-1 text-xl text-black font-bold">
                        نظم، کیفیت و هماهنگی
                    </p>
                    اجرا شود.
                </p>

                <p className="leading-8 text-lg text-gray-900">
                    ما با شناخت نیاز هر رویداد، خدمات خود را متناسب با فضای اجرا
                    و نوع مراسم ارائه می‌دهیم تا تجربه‌ای حرفه‌ای و به‌یادماندنی
                    برای شما و مهمانانتان رقم بخورد.
                </p>
                <a
                    href="tel:02122269808"
                    className="rounded-lg bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600 transition-colors"
                >
                    تماس مستقیم
                </a>
            </div>

            <img
                src={aboutImage}
                alt="تیم پذیرایی مجلس آرا در حال پذیرایی از مهمانان"
                loading="lazy"
                className="w-full h-full object-cover rounded-xl shadow-lg"
            />
        </section>
    );
}

export default About;
