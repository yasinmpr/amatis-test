import ServiceCard from "./serviceCard";
import service1 from "../../assets/service1.webp";
import service2 from "../../assets/service2.webp";
import service3 from "../../assets/service3.webp";
import service4 from "../../assets/service4.webp";
import service5 from "../../assets/service5.webp";
import service6 from "../../assets/service6.webp";
import service7 from "../../assets/service7.webp";
import service8 from "../../assets/service8.webp";
import service9 from "../../assets/service9.webp";
import service10 from "../../assets/service10.webp";
import service11 from "../../assets/service11.webp";
import service12 from "../../assets/service12.webp";

const services = [
    {
        title: "خدمات پذیرایی",
        link: "#/خدمات-پذیرایی",
        image: service1,
    },
    {
        title: "کافه بار و نوشیدنی",
        link: "#/کافه-بار-و-نوشیدنی",
        image: service2,
    },
    {
        title: "فینگرفود",
        link: "#/فینگرفود",
        image: service3,
    },
    {
        title: "غذا و کترینگ",
        link: "#/غذا-و-کترینگ",
        image: service4,
    },
    {
        title: "نیروی انسانی و تشریفات",
        link: "#/نیروی-انسانی-و-تشریفات",
        image: service5,
    },
    {
        title: "گل و تاج گل",
        link: "#/گل-و-تاج-گل",
        image: service6,
    },
    {
        title: "برگذاری ایونت",
        link: "#/برگذاری-ایونت",
        image: service7,
    },
    {
        title: "پذیرایی همایش",
        link: "#/پذیرایی-همایش",
        image: service8,
    },
    {
        title: "پذیرایی کنگره",
        link: "#/پذیرایی-کنگره",
        image: service9,
    },
    {
        title: "پذیرایی مراسم",
        link: "#/پذیرایی-مراسم",
        image: service10,
    },
    {
        title: "خدمات ترحیم",
        link: "#/خدمات-ترحیم",
        image: service11,
    },
    {
        title: "خدمات تولد",
        link: "#/خدمات-تولد",
        image: service12,
    },
];

function Services() {
    return (
        <div className="w-full rounded-lg flex flex-col items-center justify-center px-24">
            <h2 className="text-3xl font-bold border-b-3 border-orange-500 rounded-2xl px-5 py-3 shadow-lg shadow-gray-500/60">
                خدمات مجلس آرا
            </h2>
            <p className="text-lg font-semibold text-gray-600 mt-4">
                خدماتی برای هر نوع مراسم
            </p>
            <div className="w-full grid grid-cols-4 gap-5 mt-8">
                {services.map((service, index) => (
                    <ServiceCard
                        key={index}
                        index={index + 1}
                        title={service.title}
                        link={service.link}
                        picture={service.image}
                    />
                ))}
            </div>
        </div>
    );
}

export default Services;
