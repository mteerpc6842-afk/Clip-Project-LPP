import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-black py-12 border-t border-white/20 backdrop-blur-md shadow-inner">
      {/* top decorative radial glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_bottom,rgba(56,189,248,0.15),transparent_70%)]" />

      <div className="relative max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        {/* Left Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">Clip</h2>
          <p className="mt-3 text-gray-300 text-sm max-w-sm">
            Clip helps organizations securely store and manage records of recent
            purchases, making data easy to insert, search, and review whenever
            needed.
          </p>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-center md:text-left">
          {/* Features */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-3">
              Features
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link
                  href="#insert-records"
                  className="hover:text-sky-400 transition-colors"
                >
                  Insert Records
                </Link>
              </li>
              <li>
                <Link
                  href="#search-records"
                  className="hover:text-sky-400 transition-colors"
                >
                  Search Records
                </Link>
              </li>
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-3">
              Product
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link
                  href="/about"
                  className="hover:text-sky-400 transition-colors"
                >
                  About Clip
                </Link>
              </li>
              <li>
                <Link
                  href="#how-it-works"
                  className="hover:text-sky-400 transition-colors"
                >
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-3">
              Support
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link
                  href="#terms"
                  className="hover:text-sky-400 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="#privacy"
                  className="hover:text-sky-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="relative max-w-6xl mx-auto mt-12 border-t border-white/10 pt-6 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Clip. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
