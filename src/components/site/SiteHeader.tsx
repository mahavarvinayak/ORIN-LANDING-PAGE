import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import mark from "@/assets/orin-mark.png";

const LINKS = [
  { to: "/product", label: "Product" },
  { to: "/agents", label: "Agents" },
  { to: "/security", label: "Your data" },
  { to: "/faq", label: "Questions" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link to="/" className="brand" aria-label="ORIN home" onClick={close}>
          <img src={mark} alt="" width={32} height={32} />
          <span>ORIN</span>
        </Link>
        <nav id="site-nav" className="site-nav" data-open={open} aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="nav-link" onClick={close}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link to="/request-access" className="btn btn-quiet btn-small" onClick={close}>
          Request access
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
