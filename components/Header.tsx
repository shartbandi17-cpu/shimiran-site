'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // This function closes the menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = (
    <>
      <Link href="/" onClick={closeMenu} className="text-gray-200 hover:text-amber-300 transition-colors font-semibold block py-2 md:py-0">صفحه اصلی</Link>
      <Link href="/products" onClick={closeMenu} className="text-gray-200 hover:text-amber-300 transition-colors font-semibold block py-2 md:py-0">محصولات</Link>
      <Link href="/about" onClick={closeMenu} className="text-gray-200 hover:text-amber-300 transition-colors font-semibold block py-2 md:py-0">درباره ما</Link>
      <Link href="/contact" onClick={closeMenu} className="text-gray-200 hover:text-amber-300 transition-colors font-semibold block py-2 md:py-0">تماس با ما</Link>
    </>
  );

  return (
    // The header is now ALWAYS transparent, unless the mobile menu is open
    <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${isMenuOpen ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" onClick={closeMenu} className="text-2xl font-extrabold text-amber-400 text-glow-gold">
            شیمیران فراز
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 space-x-reverse">
            {navLinks}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="text-white h-7 w-7" /> : <Menu className="text-white h-7 w-7" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden"
          >
            <div className="flex flex-col items-center py-4 space-y-2 border-t border-gray-800">
              {navLinks}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}