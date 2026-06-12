'use client';

import { useState, useEffect } from 'react';

const navLinks = [
  { name: '作品', href: '#work' },
  { name: '关于', href: '#about' },
  { name: '联系', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md' : ''
      }`}
      role="banner"
    >
      <nav className="container flex items-center justify-between h-20" aria-label="主导航">
        <a
          href="#"
          className="text-lg font-semibold tracking-tight hover:opacity-70 focus-visible:opacity-70"
          aria-label="Jamin - 回到首页"
        >
          Jamin<span className="text-[#a3a3a3]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-[#a3a3a3] hover:text-white transition-colors focus-visible:text-white"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex text-sm text-[#a3a3a3] hover:text-white transition-colors focus-visible:text-white"
        >
          联系我 →
        </a>

        {/* Mobile menu button - 44px touch target */}
        <button
          className="md:hidden text-white p-2 -mr-2"
          aria-label="打开菜单"
          aria-expanded="false"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
