import { useState, useEffect } from "react";
import NavLinks from "./NavLinks";
import { navLeft, navRight } from "./navItems";
import HamburgerButton from "./HamburgerButton";
import MobileMenu from "./MobileMenu";
import { images } from "../../../constans/index";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const onScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        onScroll(); 
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <nav
                className={`fixed left-0 right-0 z-50 flex items-center justify-center gap-8 px-6 py-4 transition-all duration-500 ${
                    scrolled
                        ? "bg-white/20 backdrop-blur-md shadow-md"
                        : "bg-transparent"
                }`}
            >
                <div className="hidden md:flex">
                    <NavLinks links={navLeft} />
                </div>

                <a href="#" >
                    <img
                        src={images.logo}
                        alt="Logo"
                        className="h-12 w-auto object-contain hover:opacity-80 transition-opacity duration-300"
                    />
                </a>

                <div className="hidden md:flex">
                    <NavLinks links={navRight} />
                </div>

                <div className="md:hidden ml-auto">
                    <HamburgerButton isOpen={isOpen} onClick={() => setIsOpen((prev) => !prev)} />
                </div>
            </nav>

            <MobileMenu isOpen={isOpen} onClose={closeMenu} />
        </>
    );
};

export default Navbar;