import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowUpRight,
  Sun,
  Moon,
  Sparkles,
  FileText,
  Mail,
  CornerDownLeft,
  Check,
} from 'lucide-react';
import { useDialogA11y } from '../lib/useDialogA11y';

export type ThemeMode = 'dark' | 'light';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenContact: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Sections' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  keywords: string;
  icon: 'nav' | 'external' | 'theme' | 'sparkle' | 'resume' | 'mail';
  perform: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onOpenContact,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useDialogA11y(isOpen, onClose, panelRef, inputRef);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      setCopiedEmail(false);
    }
  }, [isOpen]);

  const jumpTo = (selector: string) => {
    onClose();
    const target = selector === '#' ? document.documentElement : document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openExternal = (url: string) => {
    onClose();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const items: PaletteItem[] = useMemo(
    () => [
      {
        id: 'nav-top',
        group: 'Sections',
        label: 'Home & Living Portrait',
        hint: 'Top',
        keywords: 'hero top home portrait mina tulsi',
        icon: 'nav',
        perform: () => jumpTo('#'),
      },
      {
        id: 'nav-about',
        group: 'Sections',
        label: 'About me',
        hint: '#about',
        keywords: 'about bio cgpa srmist',
        icon: 'nav',
        perform: () => jumpTo('#about'),
      },
      {
        id: 'nav-projects',
        group: 'Sections',
        label: 'Projects showcase',
        hint: '#projects',
        keywords: 'projects work demos code',
        icon: 'nav',
        perform: () => jumpTo('#projects'),
      },
      {
        id: 'nav-skills',
        group: 'Sections',
        label: 'Technical Skills',
        hint: '#services',
        keywords: 'skills tech stack languages react python docker',
        icon: 'nav',
        perform: () => jumpTo('#services'),
      },
      {
        id: 'nav-experience',
        group: 'Sections',
        label: 'Experience timeline',
        hint: '#experience',
        keywords: 'experience placfv dbug insider aaruush',
        icon: 'nav',
        perform: () => jumpTo('#experience'),
      },
      {
        id: 'nav-wins',
        group: 'Sections',
        label: 'Wins & Certifications',
        hint: '#certifications',
        keywords: 'wins hackathon nitrostack 806 awards',
        icon: 'nav',
        perform: () => jumpTo('#certifications'),
      },
      {
        id: 'nav-contact',
        group: 'Sections',
        label: 'Say hello & Links',
        hint: '#contact',
        keywords: 'contact email github linkedin footer',
        icon: 'nav',
        perform: () => jumpTo('#contact'),
      },
      {
        id: 'proj-aegis',
        group: 'Projects',
        label: '01 · Aegis',
        hint: 'MCP agent security',
        keywords: 'aegis mcp security capability graph 1st place',
        icon: 'nav',
        perform: () => jumpTo('#project-aegis'),
      },
      {
        id: 'proj-recallify',
        group: 'Projects',
        label: '02 · Recallify',
        hint: 'Live demo',
        keywords: 'recallify visual knowledge ocr pgvector live demo',
        icon: 'external',
        perform: () => openExternal('https://recallify-virid.vercel.app'),
      },
      {
        id: 'proj-srm',
        group: 'Projects',
        label: '03 · SRM Redesign',
        hint: 'Live demo',
        keywords: 'srm redesign 3d campus explorer live demo',
        icon: 'external',
        perform: () => openExternal('https://srm-redesign-one.vercel.app/'),
      },
      {
        id: 'proj-setlit',
        group: 'Projects',
        label: '04 · Setl-it',
        hint: 'Live demo',
        keywords: 'setlit split expense spring boot postgres live demo',
        icon: 'external',
        perform: () => openExternal('https://setl-it.vercel.app'),
      },
      {
        id: 'proj-ecoscan',
        group: 'Projects',
        label: '05 · EcoScan',
        hint: 'Live demo',
        keywords: 'ecoscan leaflet groq vision civic map live demo',
        icon: 'external',
        perform: () => openExternal('https://eco-scan-eight.vercel.app/'),
      },
      {
        id: 'proj-qbitx',
        group: 'Projects',
        label: '06 · QBitX',
        hint: 'Live demo',
        keywords: 'qbitx qnoise quantum noise lstm esp32 live demo',
        icon: 'external',
        perform: () => openExternal('https://q-noise-q-bit-x.vercel.app'),
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme',
        hint: theme === 'dark' ? 'Currently Dark' : 'Currently Light',
        keywords: 'theme dark light mode toggle appearance color',
        icon: 'theme',
        perform: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-contact',
        group: 'Actions',
        label: 'Open contact message dialog',
        hint: 'Write me',
        keywords: 'message hire contact email modal',
        icon: 'mail',
        perform: () => {
          onClose();
          onOpenContact();
        },
      },
      {
        id: 'act-portrait',
        group: 'Actions',
        label: 'Make the portrait react',
        hint: 'Hero 3D portrait',
        keywords: 'portrait react expression sneeze cheeky wow',
        icon: 'sparkle',
        perform: () => {
          jumpTo('#');
          window.setTimeout(() => {
            window.dispatchEvent(new CustomEvent('portrait-react'));
          }, 120);
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume PDF',
        hint: 'Tulsi_Resume.pdf',
        keywords: 'resume cv pdf download',
        icon: 'resume',
        perform: () => openExternal('/Tulsi_Resume.pdf'),
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied singhtulsi1919@gmail.com' : 'Copy email address',
        hint: 'singhtulsi1919@gmail.com',
        keywords: 'copy email gmail address clipboard',
        icon: 'mail',
        perform: () => {
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText('singhtulsi1919@gmail.com').catch(() => {});
          }
          setCopiedEmail(true);
          window.setTimeout(() => onClose(), 450);
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub profile',
        hint: 'itsTulsi',
        keywords: 'github code repositories',
        icon: 'external',
        perform: () => openExternal('https://github.com/itsTulsi'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn profile',
        hint: 'tulsi-19343b380',
        keywords: 'linkedin profile connect',
        icon: 'external',
        perform: () => openExternal('https://linkedin.com/in/tulsi-19343b380'),
      },
    ],
    [theme, copiedEmail]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      if (filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].perform();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-night/80 pt-[10vh] px-4"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            tabIndex={-1}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onKeyDown={handleKeyDown}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-xl border border-line bg-raised text-fg overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 text-fg-3 shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, theme, or resume..."
                aria-label="Filter commands"
                className="w-full bg-transparent text-[1rem] text-fg placeholder:text-fg-3 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md border border-line text-fg-2 hover:text-fg hover:border-edge transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Command List */}
            <div className="max-h-[56vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-[0.9375rem] text-fg-3">
                  Nothing matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.perform}
                      className={`w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        selected ? 'bg-surface border border-edge text-fg' : 'border border-transparent text-fg-2 hover:bg-surface'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="text-fg-3 shrink-0">
                          {item.icon === 'theme' ? (
                            theme === 'dark' ? (
                              <Sun className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Moon className="h-4 w-4" aria-hidden="true" />
                            )
                          ) : item.icon === 'sparkle' ? (
                            <Sparkles className="h-4 w-4" aria-hidden="true" />
                          ) : item.icon === 'resume' ? (
                            <FileText className="h-4 w-4" aria-hidden="true" />
                          ) : item.icon === 'mail' ? (
                            copiedEmail && item.id === 'act-copy-email' ? (
                              <Check className="h-4 w-4 text-vermilion" aria-hidden="true" />
                            ) : (
                              <Mail className="h-4 w-4" aria-hidden="true" />
                            )
                          ) : item.icon === 'external' ? (
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <CornerDownLeft className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                        <span className="text-[0.9375rem] font-medium text-fg truncate">
                          {item.label}
                        </span>
                      </span>

                      <span className="text-[0.8125rem] text-fg-3 shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface px-4 py-2 text-[0.8125rem] text-fg-3">
              <span>Use ↑ ↓ and Enter to run</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
