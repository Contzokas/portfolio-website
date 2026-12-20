import Link from "next/link";
import { navLinks } from "./navLinks";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-muted">
        <p>
          <span className="text-accent">●</span> &copy; {new Date().getFullYear()} Constantinos Tzokas
          <span className="mx-2 text-line">│</span>
          process exited with code <span className="text-accent">0</span>
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="py-2 hover:text-accent transition-colors">
              ./{label}
            </Link>
          ))}
          <a
            href="https://github.com/Contzokas"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 hover:text-accent transition-colors"
          >
            github↗
          </a>
        </div>
      </div>
    </footer>
  );
}
