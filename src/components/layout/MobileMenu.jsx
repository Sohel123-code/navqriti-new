import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";

export default function MobileMenu({ navigation, pathname, open, onClose, showPartnerLink = true, dark = false }) {
  const ref = useRef(null);
  useEffect(() => {
    if (open && !ref.current.open) {
      document.dispatchEvent(new Event("navqriti:dialog-opening"));
      ref.current.showModal();
    }
    else if (!open && ref.current.open) ref.current.close();
  }, [open]);
  const navigate = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    ref.current.close();
    onClose();
  };
  return (
    <dialog
      ref={ref}
      className={`mobile-menu ${dark ? "mobile-menu--dark" : ""}`}
      aria-label="Navigation"
      data-lenis-prevent
      onCancel={onClose}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="mobile-menu-top">
        <span className="wordmark">
          NavQriti<span>↗</span>
        </span>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X />
        </button>
      </div>
      <nav>
        {navigation.map((item, index) => item.children ? <details className="mobile-nav-group" key={item.label} open={item.active}><summary data-active={item.active}><span className="mono">0{index + 1}</span><span className="nav-page-label">{item.label}</span><span aria-hidden="true">+</span></summary><div>{item.children.map(link => <a href={link.href} key={link.href} onClick={navigate} aria-current={pathname === link.href ? "page" : undefined}><span className="nav-page-label">{link.label}</span><ArrowUpRight size={17} /></a>)}</div></details> : (
          <a key={item.href} href={item.href} onClick={navigate} aria-current={pathname === item.href ? "page" : undefined}>
            <span className="mono">0{index + 1}</span>
            <span className="nav-page-label">{item.label}</span>
            <ArrowUpRight size={22} />
          </a>
        ))}
      </nav>
      {showPartnerLink && <a className="partner-link" href="/contact" onClick={navigate} aria-current={pathname === "/contact" ? "page" : undefined}><span className="nav-page-label">Contact</span> <ArrowUpRight size={18} /></a>}
      <p className="eyebrow">Discover. Create. Deploy.</p>
    </dialog>
  );
}
