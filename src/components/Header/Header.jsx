import "./Header.css";

const homeLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
  { label: "Blog", href: "/blog" },
];

const blogLinks = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

const Header = ({ page = "home" }) => {
  const links = page === "blog" ? blogLinks : homeLinks;

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="/" className="site-logo">
          Jeremy Yandell
        </a>

        <ul className="nav-links">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={
                  page === "blog" && href === "/blog" ? "page" : undefined
                }
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
