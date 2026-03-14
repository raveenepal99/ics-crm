import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/writings", label: "Writings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container inner-header">
        <Link href="/" className="brand" aria-label="Go to homepage">
          Ravee Nepal
        </Link>
        <nav aria-label="Primary">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
