
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-black/20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-5 py-6 sm:grid-cols-[1fr_auto_1fr] sm:px-8 lg:px-12">
        <p className="text-center text-xs text-muted sm:col-start-2">
          © 2026 Dehemi Wijesuriya. All rights reserved.
        </p>
        <a
          href="#home"
          className="flex items-center justify-center gap-2 text-xs text-muted transition-colors hover:text-cyan sm:col-start-3 sm:justify-self-end"
        >
          Back to top
          <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}
