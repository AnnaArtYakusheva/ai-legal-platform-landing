import React, { useState, useEffect } from 'react';
import { Container } from './ui/Container';
import { Button } from './ui/Button';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onDemoClick: () => void;
}

export function Header({ onDemoClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Как работает', href: '#how-it-works' },
    { name: 'Возможности', href: '#demo' },
    { name: 'Для кого', href: '#for-whom' },
    { name: 'Безопасность', href: '#security' },
    { name: 'Вопросы', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-slate-200 flex items-center h-[76px] ${
        isScrolled ? 'shadow-sm' : ''
      }`}
    >
      <Container className="w-full">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center shrink-0">
            <a href="#" className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">
              <img
                src="/ai-legal-platform-horizontal-logo.png"
                alt="AI Legal Platform"
                className="h-[60px] sm:h-[64px] w-auto max-w-none object-contain"
              />
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[16px] font-medium text-[#142F65]/80 hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <Button className="!text-[16px] font-semibold !h-[44px] !px-6" onClick={onDemoClick}>
              Получить доступ к демо
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden min-h-11 min-w-11 inline-flex items-center justify-center text-[#142F65] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 py-6 px-4 flex flex-col space-y-5 shadow-lg">
            <nav id="mobile-navigation" className="flex flex-col space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[16px] font-medium text-slate-800 hover:text-[#142F65] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <Button
              className="w-full !text-[16px] font-semibold !h-[48px] mt-2"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onDemoClick();
              }}
            >
              Получить доступ к демо
            </Button>
          </div>
        )}
      </Container>
    </header>
  );
}
