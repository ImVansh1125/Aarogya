'use client';

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import { Menu, Phone, Mail, MapPin, Calendar, FileText } from 'lucide-react';

export function Header({ openLogin }: { openLogin?: () => void }) {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkBackground, setIsDarkBackground] = useState(false);

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Blog', href: '#blog' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 50);

      const heroHeight = window.innerHeight * 0.6;
      if (offset < heroHeight) {
        setIsDarkBackground(false);
      } else {
        const footerSection = document.querySelector('footer');
        const testimonialsSection = document.querySelector('#testimonials');

        if (footerSection instanceof HTMLElement) {
          const footerTop = footerSection.offsetTop;
          if (offset >= footerTop - 100) {
            setIsDarkBackground(true);
            return;
          }
        }

        if (testimonialsSection instanceof HTMLElement) {
          const testimonialsTop = testimonialsSection.offsetTop;
          const testimonialsBottom = testimonialsTop + testimonialsSection.offsetHeight;
          if (offset >= testimonialsTop - 100 && offset < testimonialsBottom + 100) {
            setIsDarkBackground(true);
            return;
          }
        }

        setIsDarkBackground(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const textColor = isDarkBackground ? 'text-white drop-shadow-sm' : 'text-[var(--medical-navy)]';
  const textColorSecondary = isDarkBackground ? 'text-gray-100 drop-shadow-sm' : 'text-gray-700';
  const logoColor = isDarkBackground ? 'text-white drop-shadow-sm' : 'text-[var(--medical-navy)]';

  return (
    <header
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/20 backdrop-blur-lg shadow-2xl border border-white/30'
          : 'bg-white/10 backdrop-blur-sm'
      }`}
    >
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 32 32" className="w-8 h-8">
              <path
                d="M2 16 L8 16 L10 10 L14 22 L18 6 L22 20 L26 12 L30 16"
                stroke={isDarkBackground && !scrolled ? 'white' : 'var(--medical-green)'}
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="18" cy="6" r="1.5" fill="var(--medical-coral)" />
            </svg>
          </div>
          <span
            className={`text-xl font-semibold transition-colors duration-300 ${
              scrolled ? 'text-[var(--medical-navy)] drop-shadow-none' : logoColor
            }`}
          >
            Aarogya 24/7
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-300 hover:text-[var(--medical-green)] ${
                scrolled ? 'text-gray-700 drop-shadow-none' : textColorSecondary
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => openLogin && openLogin()} // open modal in App
            className={`transition-all duration-300 ${
              scrolled
                ? 'border-[var(--medical-teal)] text-[var(--medical-teal)] hover:bg-[var(--medical-teal)] hover:text-white bg-white/50 backdrop-blur-sm'
                : isDarkBackground
                ? 'border-white/20 text-white'
                : 'border-[var(--medical-teal)] text-[var(--medical-teal)]'
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            Get Report
          </Button>

          <Button
            className="bg-[var(--medical-green)] hover:bg-[var(--medical-green)]/90"
            onClick={() => navigate('/tests')}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Book a Test
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            aria-label="Open menu"
            onClick={() => setIsOpen(true)}
            className="p-2 rounded-md hover:bg-white/10 transition"
          >
            <Menu className={`w-6 h-6 ${isDarkBackground ? 'text-white' : 'text-[var(--medical-navy)]'}`} />
          </button>
        </div>

        {/* Mobile sheet */}
        <Sheet open={isOpen} onOpenChange={(val) => setIsOpen(val)}>
          <SheetTrigger />
          <SheetContent side="right" className="w-[90%] max-w-sm">
            <div className="px-4 py-6">
              <SheetTitle className="text-lg font-semibold">Menu</SheetTitle>
              <SheetDescription className="text-sm text-gray-500 mb-4">Navigate the site</SheetDescription>

              <div className="flex flex-col space-y-3">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium"
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              <div className="flex flex-col space-y-3 pt-6 border-t">
                <Button
                  variant="outline"
                  className="border-[var(--medical-teal)] text-[var(--medical-teal)] hover:bg-[var(--medical-teal)] hover:text-white"
                  onClick={() => {
                    setIsOpen(false);
                    openLogin && openLogin(); // open modal from mobile menu via prop
                  }}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Get Report
                </Button>

                <Button
                  className="bg-[var(--medical-green)] hover:bg-[var(--medical-green)]/90"
                  onClick={() => {
                    setIsOpen(false);
                    navigate('/tests');
                  }}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book a Test
                </Button>
              </div>

              <div className="flex flex-col space-y-3 pt-6 border-t text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+91 6397005658</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>contact@aarogyapathology.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>123 DELHI</span>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export default Header;
