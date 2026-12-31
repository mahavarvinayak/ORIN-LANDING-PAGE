import { Link } from "@tanstack/react-router";

import { CONTACT_EMAIL, PI_LAB_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-maker">
          ORIN is made by <a href={PI_LAB_URL}>THE PI LAB</a>, a technology and AI engineering
          studio.
        </p>
        <div className="footer-row">
          <nav className="footer-links" aria-label="Footer">
            <Link to="/product">Product</Link>
            <Link to="/agents">Agents</Link>
            <Link to="/security">Your data</Link>
            <Link to="/faq">Questions</Link>
            <Link to="/about">About</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <p className="footer-legal">© 2026 Vinayak Mahavar.</p>
      </div>
    </footer>
  );
}
