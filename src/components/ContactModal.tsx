import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Check, Copy, ArrowUpRight, MapPin } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const email = 'singhtulsi1919@gmail.com';
  const phone = '+91 9334943611';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-lg rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute right-6 top-6 rounded-full border border-[#D7E2EA]/20 p-2 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-2">
              Let&apos;s Talk
            </h2>
            <p className="text-sm sm:text-base font-light text-[#D7E2EA]/70 mb-5">
              B.Tech CSE (Cloud Computing) at SRMIST · Open to internships, hackathons, and AI / full-stack collaborations.
            </p>

            <div className="space-y-2.5 mb-5">
              <div className="flex items-center justify-between rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#BBCCD7]" />
                  <span className="text-sm sm:text-base font-medium tracking-wide truncate">
                    {email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 shrink-0 rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-xs uppercase tracking-wider hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-[#D7E2EA]/80">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#BBCCD7]" />
                  {phone}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#D7E2EA]/60">
                  <MapPin className="h-3.5 w-3.5" />
                  Chennai, India
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://github.com/itsTulsi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 px-4 py-1.5 text-xs uppercase tracking-wider hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://linkedin.com/in/tulsi-19343b380"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 px-4 py-1.5 text-xs uppercase tracking-wider hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.04] p-6 text-center">
                <p className="text-base font-medium uppercase tracking-wider text-white">
                  Message Received
                </p>
                <p className="text-sm font-light text-[#D7E2EA]/70 mt-1">
                  Thank you! Tulsi will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="YOUR NAME"
                    className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-transparent px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="YOUR EMAIL"
                    className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-transparent px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
                  />
                </div>
                <div>
                  <textarea
                    rows={3}
                    required
                    placeholder="TELL ME ABOUT YOUR PROJECT"
                    className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-transparent px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-medium uppercase tracking-widest text-white transition-transform hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow:
                      '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                >
                  Send Inquiry
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
