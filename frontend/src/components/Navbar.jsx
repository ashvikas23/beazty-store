import { Link } from "react-router-dom";
import { ShoppingCart, Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur border-b border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO ICON */}
        <Link
          to="/"
          className="flex items-center gap-2 text-[#dc2626] hover:opacity-80 transition"
        >
          <Sparkles size={22} />
          <span className="sr-only">Home</span>
        </Link>

        {/* ACTION ICONS */}
        <div className="flex items-center gap-6">

          {/* DISCORD */}
          <a
            href="https://discord.gg/GYgafvY4Sz"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 hover:text-[#dc2626] transition"
            aria-label="Discord"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.078.037c-.211.375-.444.864-.608 1.249a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.249.077.077 0 0 0-.078-.037 19.736 19.736 0 0 0-4.885 1.515.069.069 0 0 0-.032.027C.533 9.045-.319 13.579.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.027c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.127c.126-.094.252-.192.371-.291a.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.099.246.198.372.291a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.076.076 0 0 0-.04.106c.36.699.77 1.364 1.225 1.994a.076.076 0 0 0 .084.027 19.876 19.876 0 0 0 6.002-3.03.077.077 0 0 0 .031-.056c.5-5.177-.838-9.673-3.548-13.66a.061.061 0 0 0-.031-.028z" />
            </svg>
          </a>

          {/* CART */}
          <Link
            to="/cart"
            className="relative text-gray-300 hover:text-[#dc2626] transition"
            aria-label="Cart"
          >
            <ShoppingCart size={22} />
            {/* Badge (later dynamic) */}
            <span className="absolute -top-2 -right-2 bg-[#dc2626] text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
