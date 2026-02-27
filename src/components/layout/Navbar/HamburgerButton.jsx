

const HamburgerButton = ({ isOpen, onClick }) => {
    return (
        <button
            onClick={onClick}
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 z-50"
        >
            <span
                className={`block h-px w-6 bg-white transition-all duration-300 origin-center ${
                    isOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
            />
            <span
                className={`block h-px w-6 bg-white transition-all duration-300 ${
                    isOpen ? "opacity-0 scale-x-0" : ""
                }`}
            />
            <span
                className={`block h-px w-6 bg-white transition-all duration-300 origin-center ${
                    isOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
            />
        </button>
    );
};

export default HamburgerButton;