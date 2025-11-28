'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-[#071624]/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400">
            <span className="text-lg font-bold text-gray-900">🌙</span>
          </div>
          <span className="text-xl font-bold text-white">
            Moon<span className="text-yellow-400">EX</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-gray-300 transition-colors hover:text-yellow-400"
          >
            Home
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium text-gray-300 transition-colors hover:text-yellow-400"
          >
            About Us
          </Link>
          <Link
            href="#roadmap"
            className="text-sm font-medium text-gray-300 transition-colors hover:text-yellow-400"
          >
            Roadmap
          </Link>
          <Link
            href="#faqs"
            className="text-sm font-medium text-gray-300 transition-colors hover:text-yellow-400"
          >
            FAQs
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-gray-300 transition-colors hover:text-yellow-400"
          >
            Contact Us
          </Link>
        </nav>

        {/* Connect Wallet Button */}
        <div className="hidden md:block">
          <button
            type="button"
            className="rounded-full bg-yellow-400 px-6 py-2 text-sm font-semibold text-gray-900 transition-colors hover:bg-yellow-300"
          >
            Connect Wallet
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex flex-col gap-1 md:hidden"
          aria-label="Toggle menu"
        >
          <span className={`h-0.5 w-6 bg-yellow-400 transition-all ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`h-0.5 w-6 bg-yellow-400 transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 bg-yellow-400 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="border-t border-gray-800 bg-[#071624] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="text-sm font-medium text-gray-300 hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="#about"
              className="text-sm font-medium text-gray-300 hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="#roadmap"
              className="text-sm font-medium text-gray-300 hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Roadmap
            </Link>
            <Link
              href="#faqs"
              className="text-sm font-medium text-gray-300 hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQs
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium text-gray-300 hover:text-yellow-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
            <button
              type="button"
              className="rounded-full bg-yellow-400 px-6 py-2 text-sm font-semibold text-gray-900"
              onClick={() => setIsMenuOpen(false)}
            >
              Connect Wallet
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
