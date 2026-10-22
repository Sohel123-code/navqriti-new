import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function NavDropdown({ item }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const current = window.location.pathname;
  const active = item.children.some(link => current === link.href || current.startsWith(`${link.href}/`));
  useEffect(() => {
    if (!open) return;
    const outside = event => { if (!ref.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return <div ref={ref} className="nav-dropdown" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={event => { if (event.key === "Escape") { setOpen(false); ref.current.querySelector("button").focus(); } }}>
    <button type="button" aria-expanded={open} aria-controls={`nav-group-${item.label}`} data-active={active} onClick={() => setOpen(value => !value)}>{item.label}<ChevronDown size={13} /></button>
    <div id={`nav-group-${item.label}`} className="nav-dropdown-panel" hidden={!open}>{item.children.map(link => <a key={link.href} href={link.href} aria-current={current === link.href ? "page" : undefined} onClick={() => setOpen(false)}>{link.label}<span aria-hidden="true">↗</span></a>)}</div>
  </div>;
}
