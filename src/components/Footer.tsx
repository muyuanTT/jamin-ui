export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-[#222]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-small">
            © {currentYear} Jamin. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a href="#work" className="text-small hover:text-white transition-colors">
              Work
            </a>
            <a href="#about" className="text-small hover:text-white transition-colors">
              About
            </a>
            <a href="#contact" className="text-small hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <a
            href="#"
            className="text-small hover:text-white transition-colors flex items-center gap-2"
          >
            Back to top
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
