
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="footer"
      className="site-footer"
    >
      <div className="site-container grid grid-cols-1 items-center gap-4 py-6 sm:grid-cols-[1fr_auto_1fr]">
        <p className="text-center text-xs text-muted sm:col-start-2">
          © 2026 Dehemi Wijesuriya. All rights reserved.
        </p>
        <a
          href="#home"
          className="site-nav-link flex items-center justify-center gap-2 text-xs sm:col-start-3 sm:justify-self-end"
        >
          Back to top
          <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}
