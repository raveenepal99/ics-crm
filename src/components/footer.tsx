import { siteConfig } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-title">Ravee Nepal</p>
          <p className="muted">{siteConfig.descriptor}</p>
        </div>
        <div className="footer-links" aria-label="Social links">
          <a href="#" aria-label="X profile placeholder">
            X
          </a>
          <a href="#" aria-label="LinkedIn profile placeholder">
            LinkedIn
          </a>
          <a href="#" aria-label="RSS feed placeholder">
            RSS
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <small>© {new Date().getFullYear()} Ravee Nepal. All rights reserved.</small>
      </div>
    </footer>
  );
}
