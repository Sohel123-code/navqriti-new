import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { navigationForPage } from "../../data/navigation";
import Container from "../ui/Container";
import MobileMenu from "./MobileMenu";
import NavDropdown from "./NavDropdown";

export default function Navbar({ pathname, dark = false, mainId = "main", showPartnerLink = true }) {
  // Keep native disclosure state on reopen, but build the drawer only on its first use.
  const [menuOpen, setMenuOpen] = useState(null);
  const headerRef = useRef(null);
  const navigation = navigationForPage(pathname);
  const showContact = showPartnerLink;
  useLayoutEffect(() => {
    const header = headerRef.current;
    const app = header.closest('.app');
    const observer = new ResizeObserver(([entry]) => {
      const height = Math.round(entry.borderBoxSize?.[0]?.blockSize ?? header.offsetHeight);
      app.style.setProperty('--nav-height', `${height}px`);
    });
    observer.observe(header, { box: 'border-box' });
    return () => { observer.disconnect(); app.style.removeProperty('--nav-height'); };
  }, []);
  return (
    <>
      <a className="skip-link" href={`#${mainId}`}>
        Skip to content
      </a>
      <header ref={headerRef} className={`navbar shared-navbar ${dark ? "navbar--dark" : ""}`}>
        <Container className="navbar-inner">
          <a href="/" className="brand" aria-label="NavQriti home">
            <span className="brand-wordmark">NavQriti</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => item.children ? <NavDropdown key={item.label} item={item} pathname={pathname} /> : (
              <a key={item.href} href={item.href} aria-current={item.href === pathname ? "page" : undefined}>
                <span className="nav-page-label">{item.label}</span>
              </a>
            ))}
          </nav>
          {showContact && <a className="nav-contact" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
            <span className="nav-page-label">Contact</span><ArrowUpRight size={17} />
          </a>}
          <button
            className="menu-toggle icon-button"
            aria-label="Open navigation"
            aria-expanded={menuOpen === true}
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>
        </Container>
      </header>
      {menuOpen !== null && <MobileMenu
        navigation={navigation}
        pathname={pathname}
        dark={dark}
        showPartnerLink={showContact}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />}
    </>
  );
}
