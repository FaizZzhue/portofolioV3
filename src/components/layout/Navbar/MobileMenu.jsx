

import { navLeft, navRight } from "./navItems";

const allItems = [...navLeft, ...navRight];

const MobileMenu = ({ isOpen, onClose }) => {
    return (
        <div
            className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md transition-all duration-500 md:hidden ${
                isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
        >
            <ul className="flex flex-col items-center gap-8 list-none">
                {allItems.map((item, index) => (
                    <li
                        key={item}
                        className="overflow-hidden"
                        style={{
                            transitionDelay: isOpen ? `${index * 60}ms` : "0ms",
                        }}
                    >
                        <a
                            href={`#${item}`}
                            onClick={onClose}
                            className={`capitalize text-3xl font-light tracking-widest text-neutral-200 hover:text-white transition-all duration-500 ${
                                isOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                            }`}
                            style={{
                                display: "block",
                                transform: isOpen ? "translateY(0)" : "translateY(2rem)",
                                opacity: isOpen ? 1 : 0,
                                transition: `transform 0.5s ease ${index * 60}ms, opacity 0.5s ease ${index * 60}ms`,
                            }}
                        >
                            {item}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default MobileMenu;