import React, { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ro', label: 'Romanian' },
    { code: 'es', label: 'Spanish' },
    { code: 'ko', label: 'Korean' },
    { code: 'zh-CN', label: 'Chinese (Simplified)' },
    { code: 'fr', label: 'French' },
    { code: 'de', label: 'German' },
    { code: 'tr', label: 'Turkish' },
    { code: 'ar', label: 'Arabic' },
    { code: 'ja', label: 'Japanese' },
    { code: 'pt', label: 'Portuguese' },
  ];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const applyLanguageCookie = (langCode: string) => {
    const cookieValue = langCode === 'en' ? '/en/en' : `/en/${langCode}`;
    document.cookie = `googtrans=${cookieValue};path=/`;
    document.cookie = `googtrans=${cookieValue};domain=${window.location.hostname};path=/`;
  };

  const switchLanguage = (langCode: string) => {
    applyLanguageCookie(langCode);

    // Try widget first; fallback to reload for reliability.
    let tries = 0;
    const maxTries = 16;
    const interval = window.setInterval(() => {
      const select = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
      if (select) {
        select.value = langCode;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        window.clearInterval(interval);
      }
      tries += 1;
      if (tries >= maxTries) {
        window.clearInterval(interval);
        window.location.reload();
      }
    }, 250);

    setIsOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-2 text-slate-400 hover:text-cyan-300 transition-colors rounded-lg hover:bg-cyan-500/10"
        title="Change language"
      >
        <Globe className="h-4 w-4" />
        <span className="text-xs font-medium hidden sm:inline">Lang</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-40 bg-nex-900/98 backdrop-blur-xl border border-cyan-500/20 rounded-lg shadow-xl shadow-black/50 overflow-hidden z-50">
          <div className="py-1 max-h-64 overflow-y-auto scrollbar-hide">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => switchLanguage(lang.code)}
                className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors"
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
