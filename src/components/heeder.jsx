import icon from "../assets/majlesaraIcon.png";
import Dropdown from "./common/dropdown";
import { FaPhone, PiFlowerLotusBold, GoTriangleDown } from "./common/icon";

const dropdownItems = [
    "خدمات پذیرایی",
    "کافه بار و نوشیدنی",
    "فینگرفود",
    "غذا و کترینگ",
    "نیروی انسانی و تشریفات",
    "گل و تاج گل",
    "برگذاری ایونت",
    "پذیرایی همایش",
    "پذیرایی کنگره",
    "پذیرایی مراسم",
    "خدمات ترحیم",
    "خدمات تولد",
];
function Header() {
    return (
        <header className="w-full h-22 flex items-center justify-between px-24 text-black">
            <img src={icon} alt="Logo" className="h-12 ml-4" />
            <nav className="flex space-x-10 text-lg font-bold">
                <a href="#" className="text-orange-500">
                    <span>مجلس آرا</span>
                </a>
                <div className="hover:text-orange-500 group">
                    <span>خدمات</span>
                    <GoTriangleDown className="inline-block mr-1" size={18} />
                    <Dropdown items={dropdownItems} />
                </div>
                <a href="#" className="hover:text-orange-500">
                    <span>مقالات</span>
                </a>
                <a href="#" className="hover:text-orange-500">
                    <span>درباره ما</span>
                </a>
                <a href="#" className="hover:text-orange-500">
                    <span>تماس با ما</span>
                </a>
            </nav>
            <div id="info" className="flex items-center gap-5">
                <a
                    href=""
                    className="hover:scale-80 transition-transform duration-500"
                >
                    <div className="bg-orange-500 w-40 h-12 p-2 flex items-center justify-center text-white">
                        <p className="text-lg font-bold">گل و تاج گل</p>
                        <PiFlowerLotusBold className=" mr-2" size={22} />
                    </div>
                </a>
                <div className="flex flex-col items-start justify-center">
                    <a
                        href="tel:02191558829"
                        className="text-gray-800 hover:text-gray-400"
                    >
                        <span>۰۲۱۹۱۵۵۸۸۲۹</span>
                    </a>
                    <a
                        href="tel:09121148829"
                        className="text-gray-800 hover:text-gray-400"
                    >
                        <span>۰۹۱۲۱۱۴۸۸۲۹</span>
                    </a>
                </div>
                <hr className="h-12 border-l border-black" />
                <div className="flex items-center w-13 aspect-square justify-center p-2 rounded-full bg-gray-800">
                    <FaPhone className="text-amber-400 w-[90%]" />
                </div>
            </div>
        </header>
    );
}

export default Header;
