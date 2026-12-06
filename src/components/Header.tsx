import { useState } from 'react';
import { Sprout, Menu, X } from 'lucide-react';
import type { Language, PageRoute } from '../data/mekongData';

interface HeaderProps {
  currentPage: PageRoute;
  lang: Language;
  onNavigate: (page: PageRoute, options?: { variety?: string; scrollToId?: string }) => void;
  onChangeLang: (lang: Language) => void;
}

export function Header({ currentPage, lang, onNavigate, onChangeLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { page: PageRoute; label: { vi: string; en: string } }[] = [
    { page: 'capabilities', label: { vi: 'Năng lực', en: 'Capabilities' } },
    { page: 'varieties', label: { vi: 'Giống gạo', en: 'Varieties' } },
    { page: 'packaging', label: { vi: 'Đóng gói', en: 'Packaging' } },
    { page: 'contact', label: { vi: 'Liên hệ', en: 'Contact' } },
  ];

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Mark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-DEFAULT bg-primary text-accent">
            <Sprout className="w-[22px] h-[22px]" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm text-on-surface tracking-tight whitespace-nowrap">
              MEKONG GRAIN
            </span>
            <span className="font-label text-label-md text-on-surface-variant whitespace-nowrap">
              Vietnam Rice Export
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary Navigation'} className="hidden lg:flex items-center gap-gutter-xl">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.page}
                href={`#/${item.page}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.page);
                }}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-primary border-b-2 border-primary py-1'
                    : 'text-on-surface-variant hover:text-primary py-1'
                }`}
              >
                {item.label[lang]}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: VI/EN Switcher + Get Sample CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Select language'}
            className="inline-flex items-center rounded-full bg-surface-container p-1 border border-outline-variant"
          >
            <button
              type="button"
              onClick={() => onChangeLang('vi')}
              aria-pressed={lang === 'vi'}
              className={`rounded-full px-3 py-1 font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'vi'
                  ? 'bg-surface text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-3 py-1 font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-surface text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigate('contact', { scrollToId: 'rfq-form' });
            }}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Nhận mẫu thử' : 'Get Sample'}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={lang === 'vi' ? 'Mở menu điều hướng' : 'Toggle navigation menu'}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface px-gutter-md py-4 flex flex-col gap-2">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className={`px-3 py-2.5 rounded-DEFAULT font-label text-label-lg ${
              currentPage === 'home' ? 'bg-surface-container text-primary' : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            {lang === 'vi' ? 'Trang chủ' : 'Home'}
          </a>
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.page}
                href={`#/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.page);
                }}
                className={`px-3 py-2.5 rounded-DEFAULT font-label text-label-lg ${
                  isActive ? 'bg-surface-container text-primary' : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                {item.label[lang]}
              </a>
            );
          })}
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigate('contact', { scrollToId: 'rfq-form' });
            }}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-on-primary font-label text-label-lg"
          >
            {lang === 'vi' ? 'Nhận mẫu thử' : 'Get Sample'}
          </a>
        </div>
      )}
    </header>
  );
}
