import type { NavItem } from "@/types/portfolio";

interface NavLinksProps {
  items: readonly NavItem[];
  onItemClick?: () => void;
}

export const NavLinks = ({ items, onItemClick }: NavLinksProps) => (
  <ul className="flex list-none items-center justify-center gap-6">
    {items.map((navLink) => (
      <li key={navLink.id}>
        <a
          href={`#${navLink.id}`}
          onClick={onItemClick}
          className="group relative text-sm font-medium uppercase tracking-widest text-text-muted transition-colors duration-200 hover:text-primary-dark"
        >
          {navLink.label}
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
        </a>
      </li>
    ))}
  </ul>
);
