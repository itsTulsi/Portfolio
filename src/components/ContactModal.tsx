import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Check, Copy, ArrowUpRight, MapPin } from 'lucide-react';
import { useDialogA11y } from '../lib/useDialogA11y';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SubmitState = 'idle' | 'sending' | 'sent' | 'mailto-opened' | 'error';

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorText, setErrorText] = useState('');

  const contactEmail = 'singhtulsi1919@gmail.com';
  useDialogA11y(isOpen, onClose, panelRef);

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
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

    if (endpoint && endpoint.trim()) {
      setSubmitState('sending');
      try {
        const response = await fetch(endpoint.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: emailInput.trim(),
            message: message.trim(),
          }),
        });

        if (response.ok) {
          setSubmitState('sent');
          setName('');
          setEmailInput('');
          setMessage('');
        } else {
          setSubmitState('error');
          setErrorText('Could not send right now. Please try email directly.');
        }
      } catch {
        setSubmitState('error');
        setErrorText('Network error while sending. Please try email directly.');
      }
      return;
    }

    const subject = `Portfolio inquiry from ${name.trim() || 'visitor'}`;
    const body = `From: ${name.trim()} (${emailInput.trim()})\n\n${message.trim()}`;
    const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    try {
      window.location.href = mailtoHref;
      setSubmitState('mailto-opened');
    } catch {
      setSubmitState('error');
      setErrorText('Could not open your email client. Copy the address above instead.');
    }
  };

  const handleClose = () => {
    setSubmitState('idle');
    setErrorText('');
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

            <h2 id="contact-dialog-title" className="text-2xl sm:text-3xl font-bold text-fg mb-2 pr-12">
              Get in touch
            </h2>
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
                    ? 'Message sent.'
                    : 'Your email app should now be open.'}
                </p>
                <p className="text-sm text-fg-2">
                  {submitState === 'sent'
                    ? 'Thanks for reaching out. I will reply as soon as I can.'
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
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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
                    onChange={(e) => setEmailInput(e.target.value)}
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
                    onChange={(e) => setMessage(e.target.value)}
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
                  className="btn btn-main w-full text-base disabled:opacity-60"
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
