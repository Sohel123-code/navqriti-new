import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function NavDropdown({ item, pathname }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const outside = event => { if (!ref.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return <div ref={ref} className="nav-dropdown" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={event => { if (event.key === "Escape") { setOpen(false); ref.current.querySelector("button").focus(); } }}>
    <button type="button" aria-expanded={open} aria-controls={`nav-group-${item.label}`} data-active={item.active} onClick={() => setOpen(value => !value)}><span className="nav-page-label">{item.label}</span><ChevronDown size={13} /></button>
    <div id={`nav-group-${item.label}`} className="nav-dropdown-panel" hidden={!open}>{open && item.children.map(link => <a key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)}><span className="nav-page-label">{link.label}</span><span aria-hidden="true">↗</span></a>)}</div>
  </div>;
}
