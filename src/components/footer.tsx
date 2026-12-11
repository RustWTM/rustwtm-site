import Link from "next/link";
import { links, release } from "@/lib/product";
import { Icon } from "./icons";
import { OxogPromo } from "./oxog-promo";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <Link href="/" className="brand">
              <img src="/brand/rustwtm-icon.svg" width="36" height="36" alt="" />
              <span>
                Rust<span className="brand-wtm">WTM</span>
              </span>
            </Link>
            <p>
              Your machine.
              <br />
              Back in your hands.
            </p>
            <span className="mono muted">Built in Rust. Made for Windows.</span>
          </div>
          <div>
            <h2>Product</h2>
            <a href="/#features">Features</a>
            <a href="/#screenshots">Screenshots</a>
            <a href="/download/">Download for Windows</a>
            <a href="/changelog/">Changelog</a>
            <a href={links.releases}>
              Releases <Icon name="external" size={12} />
            </a>
          </div>
          <div>
            <h2>Resources</h2>
            <a href="/docs/">Documentation</a>
            <a href="/docs/#first-run">Getting started</a>
            <a href="/brand/">Brand assets</a>
            <a href="/privacy/">Privacy & security</a>
          </div>
          <div>
            <h2>Open source</h2>
            <a href={links.github}>
              GitHub <Icon name="external" size={12} />
            </a>
            <a href={links.issues}>Report an issue</a>
            <a href={links.contributing}>Contribute</a>
            <a href={links.license}>MIT license</a>
          </div>
        </div>
        <OxogPromo />
        <div className="footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} <a href="https://oxog.net">oxog.net</a>. All rights
            reserved.
          </span>
          <span className="footer-last">
            <a href={release.url} className="mono">
              <span className="status-dot" />
              {release.version}
            </a>
            <span>Open source. Yours to explore.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
