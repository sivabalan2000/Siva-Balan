import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { LoadingScreen } from './components/LoadingScreen';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { NAV_ITEMS, RESUME_CONFIG } from './data/portfolio';
import { triggerResumeDownload } from './utils/resumePdf';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync canonical and OpenGraph URL dynamically for the active deployment host
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  // Track active section for the animated navigation indicator
  useEffect(() => {
    const sectionIds = ['top', ...NAV_ITEMS.map((item) => item.id), 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'top' ? '' : id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleDownloadResume = useCallback(() => {
    triggerResumeDownload();
    setToastMessage(
      RESUME_CONFIG.isPlaceholder
        ? 'Downloaded placeholder resume PDF (replace with your final resume when ready).'
        : 'Resume PDF download started.'
    );
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080B14] text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <LoadingScreen />
        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero onDownloadResume={handleDownloadResume} />
          <MarqueeStrip />
          <About />
          <Expertise />
          <Projects />
          <Journey />
          <Resume
            onDownloadResume={handleDownloadResume}
            previewOpen={resumePreviewOpen}
            onOpenPreview={() => setResumePreviewOpen(true)}
            onClosePreview={() => setResumePreviewOpen(false)}
          />
          <Contact />
        </main>

        <Footer />

        {/* Subtle download confirmation notification */}
        <AnimatePresence>
          {toastMessage ? (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-white/15 bg-[#0E1526]/95 px-4 py-3.5 text-xs sm:text-sm text-slate-100 shadow-2xl backdrop-blur-xl"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              <span className="leading-snug">{toastMessage}</span>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                aria-label="Dismiss notification"
                className="ml-1 text-slate-400 transition-colors hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
