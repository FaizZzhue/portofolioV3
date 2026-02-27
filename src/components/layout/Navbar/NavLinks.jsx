

const navLeft = ["about", "skills"];
const navRight = ["projects", "contact"];

const NavLinks = ({links, onClick }) => {
    return (
        <ul className="flex-1 flex justify-center items-center list-none gap-6">
            {links.map((item) => (
                <li key={item}>
                    <a
                        href={`#${item}`}
                        onClick={onClick}
                        className="uppercase text-sm font-medium tracking-widest text-neutral-500 hover:text-pink-500 transition-colors duration-300 relative group"
                    >
                        {item}
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-pink-500 group-hover:w-full transition-all duration-300" />
                    </a>
                </li>
            ))}
        </ul>
    );
};

export default NavLinks;
export { navLeft, navRight};