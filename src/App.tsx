/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import type { Language, PageRoute, RiceVariety } from './data/mekongData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SpecSheetModal } from './components/SpecSheetModal';
import { HomePage } from './pages/HomePage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { VarietiesPage } from './pages/VarietiesPage';
import { PackagingPage } from './pages/PackagingPage';
import { RequestSamplePage } from './pages/RequestSamplePage';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (hash === 'capabilities') return 'capabilities';
  if (hash === 'varieties') return 'varieties';
  if (hash === 'packaging') return 'packaging';
  if (hash === 'contact' || hash === 'request-sample') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute());
  const [lang, setLang] = useState<Language>('vi');
  const [specModalVariety, setSpecModalVariety] = useState<RiceVariety | null>(null);
  const [prefillVariety, setPrefillVariety] = useState<string | undefined>(undefined);
  const [prefillPackaging, setPrefillPackaging] = useState<string | undefined>(undefined);
  const [prefillPort, setPrefillPort] = useState<string | undefined>(undefined);
  const [footerVariety, setFooterVariety] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const titles: Record<PageRoute, { vi: string; en: string }> = {
      home: {
        vi: 'Mekong Grain — Xuất Khẩu Lúa Gạo Việt Nam',
        en: 'Mekong Grain — Vietnam Rice Export',
      },
      capabilities: {
        vi: 'Năng lực & Chứng nhận — Mekong Grain',
        en: 'Capabilities & Quality — Mekong Grain',
      },
      varieties: {
        vi: 'Danh mục Giống gạo — Mekong Grain',
        en: 'Rice Varieties — Mekong Grain',
      },
      packaging: {
        vi: 'Đóng gói & Gia công OEM — Mekong Grain',
        en: 'Packaging & OEM — Mekong Grain',
      },
      contact: {
        vi: 'Nhận mẫu thử & Báo giá B2B — Mekong Grain',
        en: 'Request Sample & B2B Quote — Mekong Grain',
      },
    };
    document.title = titles[currentPage][lang];
  }, [currentPage, lang]);

  const handleNavigate = useCallback(
    (
      page: PageRoute,
      options?: { variety?: string; port?: string; packaging?: string; scrollToId?: string }
    ) => {
      if (options?.variety) setPrefillVariety(options.variety);
      if (options?.packaging) setPrefillPackaging(options.packaging);
      if (options?.port) setPrefillPort(options.port);

      const targetHash = page === 'home' ? '#/' : `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setCurrentPage(page);

      requestAnimationFrame(() => {
        if (options?.scrollToId) {
          const el = document.getElementById(options.scrollToId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        currentPage={currentPage}
        lang={lang}
        onNavigate={handleNavigate}
        onChangeLang={setLang}
      />

      {currentPage === 'home' && (
        <HomePage
          lang={lang}
          onNavigate={handleNavigate}
          onOpenSpecModal={setSpecModalVariety}
          onPrefillFooterVariety={setFooterVariety}
        />
      )}

      {currentPage === 'capabilities' && (
        <CapabilitiesPage lang={lang} onNavigate={handleNavigate} />
      )}

      {currentPage === 'varieties' && (
        <VarietiesPage
          lang={lang}
          onNavigate={handleNavigate}
          onOpenSpecModal={setSpecModalVariety}
        />
      )}

      {currentPage === 'packaging' && (
        <PackagingPage lang={lang} onNavigate={handleNavigate} />
      )}

      {currentPage === 'contact' && (
        <RequestSamplePage
          lang={lang}
          initialVariety={prefillVariety}
          initialPackaging={prefillPackaging}
          initialPort={prefillPort}
        />
      )}

      <Footer
        currentPage={currentPage}
        lang={lang}
        prefilledVariety={footerVariety}
        onNavigate={handleNavigate}
      />

      <SpecSheetModal
        variety={specModalVariety}
        lang={lang}
        onClose={() => setSpecModalVariety(null)}
        onRequestSample={(varietyCode) =>
          handleNavigate('contact', { variety: varietyCode, scrollToId: 'rfq-form' })
        }
      />
    </div>
  );
}
