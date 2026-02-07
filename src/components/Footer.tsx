import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand column */}
          <div className="footer-brand-col">
            <Logo variant="wordmark" height={28} />
            <p className="footer-tagline">
              The definitive platform for competitive table football. Professional
              tactics, live match analysis, and everything the serious foosball
              player needs to dominate the table.
            </p>
          </div>

          {/* Content links */}
          <div className="footer-col">
            <h4>Content</h4>
            <ul>
              <li><Link href="/tactics">Tactics</Link></li>
              <li><Link href="/matches">Match Reports</Link></li>
              <li><Link href="/blog">All Articles</Link></li>
            </ul>
          </div>

          {/* Site links */}
          <div className="footer-col">
            <h4>Site</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} FoosLife. All rights reserved.
          </p>
          <p className="footer-powered">
            Powered by{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js
            </a>{" "}
            &amp;{" "}
            <a
              href="https://notion.so"
              target="_blank"
              rel="noopener noreferrer"
            >
              Notion
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
