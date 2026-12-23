import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { TrainerPage } from './components/TrainerPage';
import { FaqPage } from './components/FaqPage';
import { ContactPage } from './components/ContactPage';
import { type PageRoute } from './data/siteData';

const VALID_PAGES: PageRoute[] = ['home', 'services', 'about', 'faq', 'contact'];

function getPageFromHash(): PageRoute {
  const cleaned = window.location.hash.replace('#', '').trim().toLowerCase();
  if (VALID_PAGES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => getPageFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (sectionId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header activePage={activePage} onNavigate={(page) => navigate(page)} />
      <main className="flex-1">
        <div key={activePage} className="animate-page-enter">
          {activePage === 'home' && (
            <HomePage onNavigate={navigate} onStartInquiry={() => navigate('contact')} />
          )}
          {activePage === 'services' && (
            <ServicesPage onStartInquiry={() => navigate('contact')} />
          )}
          {activePage === 'about' && <TrainerPage />}
          {activePage === 'faq' && <FaqPage />}
          {activePage === 'contact' && <ContactPage />}
        </div>
      </main>
      <Footer onNavigate={(page) => navigate(page)} />
    </div>
  );
}
