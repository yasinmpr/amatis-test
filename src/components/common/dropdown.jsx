function Dropdown({ items = [] }) {
    return (
        <div className="relative">
            <div
                className="absolute top-full right-0 translate-1/3 z-50 min-w-48 w-auto
                rounded-lg bg-white shadow-lg border border-gray-100
                opacity-0 invisible translate-y-2
                group-hover:opacity-100 group-hover:visible
                group-hover:translate-y-0
                transition-all duration-200"
            >
                <ul className="w-100 py-2 pb-0 grid grid-cols-2 gap-1">
                    {items.map((item, index) => (
                        <li
                            className="w-auto border-b border-gray-400"
                            key={index}
                        >
                            <a
                                href={"#"}
                                className="flex justify-center items-center px-4 py-3 text-sm font-bold text-gray-700
                                hover:bg-gray-600 hover:text-white
                                transition-colors"
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Dropdown;
