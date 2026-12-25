import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Check, Copy, ArrowUpRight, MapPin } from 'lucide-react';
import { useDialogA11y } from '../lib/useDialogA11y';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SubmitState = 'idle' | 'sending' | 'sent' | 'mailto-opened' | 'error';
type PortraitMood = 'rest' | 'down' | 'grin' | 'hearts';

const CONTACT_PORTRAIT_MOODS: PortraitMood[] = ['rest', 'down', 'grin', 'hearts'];

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const DEFAULT_WEB3FORMS_KEY = 'cddd8a26-d3c1-47f0-8501-48c4719ea909';

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorText, setErrorText] = useState('');
  const typingTimerRef = useRef<number>(0);

  const contactEmail = 'singhtulsi1919@gmail.com';
  useDialogA11y(isOpen, onClose, panelRef, nameInputRef);

  // Load only the four contact moods, and only once the form opens
  useEffect(() => {
    if (!isOpen) return;
    CONTACT_PORTRAIT_MOODS.forEach((mood) => {
      const img = new Image();
      img.src = `/portrait/${mood}.webp`;
    });
  }, [isOpen]);

  useEffect(() => {
    return () => window.clearTimeout(typingTimerRef.current);
  }, []);

  const allFilled = Boolean(name.trim() && emailInput.trim() && message.trim());
  const portraitMood: PortraitMood =
    submitState === 'sent'
      ? 'hearts'
      : allFilled
        ? 'grin'
        : isTyping
          ? 'down'
          : 'rest';

  const noteTyping = () => {
    setIsTyping(true);
    window.clearTimeout(typingTimerRef.current);
    typingTimerRef.current = window.setTimeout(() => setIsTyping(false), 1200);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');
    const customEndpoint = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();
    const web3formsKey =
      (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || DEFAULT_WEB3FORMS_KEY;
    const endpoint = customEndpoint || WEB3FORMS_ENDPOINT;
    const isWeb3Forms = endpoint === WEB3FORMS_ENDPOINT;

    setSubmitState('sending');
    try {
      const payload = isWeb3Forms
        ? {
            access_key: web3formsKey,
            subject: `Portfolio inquiry from ${name.trim() || 'visitor'}`,
            from_name: 'Tulsi Portfolio',
            replyto: emailInput.trim(),
            name: name.trim(),
            email: emailInput.trim(),
            message: message.trim(),
            botcheck: '',
          }
        : {
            name: name.trim(),
            email: emailInput.trim(),
            message: message.trim(),
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (response.ok && (!isWeb3Forms || result?.success !== false)) {
        setSubmitState('sent');
        setName('');
        setEmailInput('');
        setMessage('');
      } else {
        setSubmitState('error');
        setErrorText(result?.message || 'Could not send right now. Please try email directly.');
      }
    } catch {
      setSubmitState('error');
      setErrorText('Network error while sending. Please try email directly.');
    }
  };

  const handleClose = () => {
    setSubmitState('idle');
    setErrorText('');
    setIsTyping(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 p-4"
          onClick={handleClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative w-full max-w-lg rounded-xl border border-line bg-raised p-6 sm:p-8 text-fg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact dialog"
              className="absolute right-5 top-5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-edge text-fg hover:border-fg hover:bg-surface transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-4 mb-3 pr-12">
              <div className="w-[72px] h-[72px] rounded-full border border-line bg-surface overflow-hidden shrink-0">
                <img
                  src={`/portrait/${portraitMood}.webp`}
                  alt=""
                  width={72}
                  height={72}
                  aria-hidden="true"
                  className="w-full h-full object-contain"
                />
              </div>
              <h2 id="contact-dialog-title" className="text-2xl sm:text-3xl font-bold text-fg">
                Get in touch
              </h2>
            </div>

            <p className="text-base text-fg-2 mb-6 max-w-[65ch]">
              Second-year CSE (Cloud Computing) at SRMIST. Open to internships, hackathons and AI or full-stack work.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-fg-3" />
                  <span className="text-sm sm:text-base font-medium text-fg truncate">
                    {contactEmail}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 shrink-0 rounded-md border border-edge px-3 min-h-[44px] text-sm font-medium text-fg hover:border-fg hover:bg-raised transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-vermilion" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-fg-3">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  Chennai, India
                </span>

                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/itsTulsi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex items-center gap-1 min-h-[44px]"
                  >
                    GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="https://linkedin.com/in/tulsi-19343b380"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex items-center gap-1 min-h-[44px]"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {submitState === 'sent' || submitState === 'mailto-opened' ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-line bg-surface p-6 text-left space-y-3"
              >
                <p className="text-base font-semibold text-fg">
                  {submitState === 'sent'
                    ? "Got it. I'll write back soon."
                    : 'Your email app should now be open.'}
                </p>
                <p className="text-sm text-fg-2">
                  {submitState === 'sent'
                    ? 'Thanks for reaching out.'
                    : `If nothing opened, email ${contactEmail} directly or copy the address above.`}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitState('idle')}
                  className="btn btn-line text-sm"
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-fg mb-1.5">
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      noteTyping();
                    }}
                    placeholder="Your name"
                    className="w-full min-h-[44px] rounded-md border border-edge bg-surface px-3.5 py-2.5 text-base text-fg placeholder:text-fg-3 focus:border-vermilion focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-fg mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      noteTyping();
                    }}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] rounded-md border border-edge bg-surface px-3.5 py-2.5 text-base text-fg placeholder:text-fg-3 focus:border-vermilion focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-fg mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      noteTyping();
                    }}
                    placeholder="Tell me about the project, role, or idea"
                    className="w-full rounded-md border border-edge bg-surface px-3.5 py-2.5 text-base text-fg placeholder:text-fg-3 focus:border-vermilion focus:outline-none resize-none"
                  />
                </div>

                {submitState === 'error' && errorText && (
                  <p role="alert" className="text-sm font-medium text-vermilion">
                    {errorText}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitState === 'sending'}
                  className="btn btn-main w-full text-base disabled:opacity-60 cursor-pointer"
                >
                  {submitState === 'sending' ? 'Sending...' : 'Send message'}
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
