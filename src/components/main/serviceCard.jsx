import backsideBackground from "../../assets/backsideBackground.webp";

function ServiceCard({ index, title, picture, link }) {
    return (
        <div className="group w-full h-66 perspective-[1000px]">
            <div className="relative w-full h-full transition-transform duration-700 transform-3d group-hover:transform-[rotateX(180deg)]">
                {/* Front Side */}
                <div
                    className="absolute inset-0 flex items-center justify-center rounded-xl text-white backface-hidden "
                    style={{
                        backgroundImage: `url(${picture})`,
                        backgroundSize: "cover",
                    }}
                >
                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent"></div>
                    <h3 className="text-xl font-bold absolute bottom-10">
                        {index}.{title}
                    </h3>
                </div>

                {/* Back Side */}
                <div
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-gray-800 text-white transform-[rotateX(180deg)] backface-hidden"
                    style={{
                        backgroundImage: `url(${backsideBackground})`,
                        backgroundSize: "cover",
                    }}
                >
                    <h3 className="text-3xl font-bold">{title}</h3>
                    <p className="p-6 font-bold text-center">
                        برای ورود به بخش {title} کلیک کنید
                    </p>
                    <a
                        href={link}
                        className=" p-2 px-4 rounded-4xl text-lg font-bold bg-white text-orange-500 border border-gray-500"
                    >
                        <span>کلیک کنید</span>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default ServiceCard;
