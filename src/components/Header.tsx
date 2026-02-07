import Link from "next/link";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/tactics", label: "Tactics" },
  { href: "/matches", label: "Matches" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <nav>
        <Link href="/" className="site-title">
          <Logo variant="full" height={40} />
        </Link>
        <div className="nav-links">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <MobileNav items={navItems} />
      </nav>
    </header>
  );
}
