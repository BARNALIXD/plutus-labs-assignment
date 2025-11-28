import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-800 bg-[#051422]">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Description */}
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400">
                <span className="text-lg font-bold text-gray-900">🌙</span>
              </div>
              <span className="text-xl font-bold text-white">
                Moon<span className="text-yellow-400">EX</span>
              </span>
            </Link>
          </div>

          {/* About Us */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">About Us</h3>
            <ul className="space-y-2">
              <li>
                <a href="#roadmap" className="text-sm text-gray-400 hover:text-yellow-400">
                  Roadmap
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-yellow-400">
                  Changelog
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-yellow-400">
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#faqs" className="text-sm text-gray-400 hover:text-yellow-400">
                  FAQs
                </a>
              </li>
              <li>
                <Link href="/api-demo" className="text-sm text-gray-400 hover:text-yellow-400">
                  API Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Contact Us</h3>
            <div className="flex gap-4">
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-yellow-400/20"
                aria-label="Telegram"
              >
                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
              </a>
              <a
                href="https://reddit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-yellow-400/20"
                aria-label="Reddit"
              >
                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.68 13.21c-.27.27-.71.27-.98 0-.27-.27-.27-.71 0-.98 1.81-1.81 1.81-4.75 0-6.56-.27-.27-.27-.71 0-.98.27-.27.71-.27.98 0 2.35 2.36 2.35 6.17 0 8.52zM6.32 7.67c.27-.27.71-.27.98 0 .27.27.27.71 0 .98-1.81 1.81-1.81 4.75 0 6.56.27.27.27.71 0 .98-.27.27-.71.27-.98 0-2.35-2.35-2.35-6.16 0-8.52zm5.68 9.83c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-yellow-400/20"
                aria-label="Twitter"
              >
                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
