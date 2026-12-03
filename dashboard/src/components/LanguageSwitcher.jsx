import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES } from '../i18n/languages';
import { useLanguage } from '../i18n/LanguageContext';

export default function LanguageSwitcher({ compact = false, align = 'auto' }) {
  const { lang, setLang, currentLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [resolvedAlign, setResolvedAlign] = useState('right');
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleToggle = () => {
    if (!open && containerRef.current) {
      if (align === 'left' || align === 'right') {
        setResolvedAlign(align);
      } else {
        const rect = containerRef.current.getBoundingClientRect();
        const menuWidth = 240;
        const spaceRight = window.innerWidth - rect.left;
        const spaceLeft = rect.right;
        // Prefer right-aligned on wide screens when there is room on the left, otherwise left-align
        if (spaceLeft >= menuWidth + 12) {
          setResolvedAlign('right');
        } else if (spaceRight >= menuWidth + 12) {
          setResolvedAlign('left');
        } else {
          setResolvedAlign('left');
        }
      }
    }
    setOpen((prev) => !prev);
  };

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select Language"
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#10B981] hover:bg-[#F8FAFC] sm:text-sm"
      >
        <Globe className="h-4 w-4 shrink-0 text-[#065F46]" />
        <span className="max-w-[92px] truncate">
          {compact ? currentLanguage.nativeName : currentLanguage.nativeName}
        </span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#475569]" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Available Languages"
          className={`absolute top-11 z-50 w-60 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-lg ${
            resolvedAlign === 'left' ? 'left-0' : 'right-0'
          }`}
        >
          <div className="max-h-72 space-y-0.5 overflow-y-auto">
            {LANGUAGES.map((item) => {
              const isSelected = item.code === lang;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setLang(item.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                    isSelected
                      ? 'bg-[#ECFDF5] font-semibold text-[#065F46]'
                      : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-semibold">{item.nativeName}</span>
                    <span className="text-[11px] text-[#475569]">({item.englishName})</span>
                  </span>
                  {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
