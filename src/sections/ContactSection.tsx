import { Github, Linkedin, Mail, MessageCircle, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { SectionNotch } from '../components/SectionNotch';
import { ThreeStage } from '../components/ThreeStage';
import { PROFILE, UI_COPY } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

interface ContactSectionProps {
  locale: Locale;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const copy = UI_COPY[locale].contact;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('job');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [statusTone, setStatusTone] = useState<'success' | 'info' | 'error'>('success');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const reasonLabel =
      copy.reasonOptions.find((item) => item.value === reason)?.label ?? reason;

    if (!PROFILE.web3formsKey && !PROFILE.formspreeEndpoint) {
      setStatusTone('info');
      setStatusMessage(copy.notConfigured);
      return;
    }

    setSending(true);
    setStatusMessage('');

    try {
      let res: Response;
      if (PROFILE.web3formsKey) {
        const formData = new FormData();
        formData.append('access_key', PROFILE.web3formsKey);
        formData.append('subject', `[Portfolio] ${reasonLabel} — ${name.trim()}`);
        formData.append('from_name', name.trim());
        formData.append('name', name.trim());
        formData.append('email', email.trim());
        formData.append('motivo', reasonLabel);
        formData.append('message', message.trim());

        res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
        });
      } else {
        res = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            motivo: reasonLabel,
            message: message.trim(),
            _subject: `[Portfolio] ${reasonLabel} — ${name.trim()}`,
          }),
        });
      }

      const data = (await res.json().catch(() => null)) as {
        success?: string | boolean;
        ok?: boolean;
        message?: string;
      } | null;

      const isSuccess =
        res.ok &&
        (data?.success === true ||
          data?.success === 'true' ||
          data?.ok === true ||
          !data);

      if (isSuccess) {
        setStatusTone('success');
        setStatusMessage(copy.sentSuccess);
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatusTone('error');
        setStatusMessage(data?.message ? `${copy.sendError} (${data.message})` : copy.sendError);
      }
    } catch {
      setStatusTone('error');
      setStatusMessage(copy.sendError);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact-wrapper">
      <div className="contact-card">
        <div className="container contact-grid">
          <div>
            <h2 className="contact-title">{copy.title}</h2>
            <p className="contact-subtitle">{copy.subtitle}</p>

            <div className="contact-subgrid">
              <div className="contact-subblock">
                <h3>{copy.col1Title}</h3>
                <p>{copy.col1Text}</p>
              </div>
              <div className="contact-subblock">
                <h3>{copy.col2Title}</h3>
                <p>{copy.col2Text}</p>
              </div>
            </div>

            <div className="social-circles">
              <a
                href={`mailto:${PROFILE.email}`}
                className="social-circle-btn"
                aria-label="Email"
                title={PROFILE.email}
              >
                <Mail size={19} />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="social-circle-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github size={19} />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="social-circle-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={19} />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="social-circle-btn"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <MessageCircle size={19} />
              </a>
            </div>

            <form className="contact-form-panel" onSubmit={handleSubmit}>
              <div className="contact-form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">{copy.formName}</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.formNamePlaceholder}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">{copy.formEmail}</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.formEmailPlaceholder}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-reason">{copy.formReason}</label>
                <select
                  id="contact-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                >
                  {copy.reasonOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">{copy.formMessage}</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.formMessagePlaceholder}
                />
              </div>

              <div className="contact-form-actions">
                <button type="submit" className="pill-btn pill-btn--orange" disabled={sending}>
                  <Send size={14} />
                  <span>{sending ? copy.sendingButton : copy.sendButton}</span>
                </button>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn pill-btn--outline-light"
                >
                  <MessageCircle size={14} />
                  <span>{copy.directEmailButton}</span>
                </a>
              </div>

              {statusMessage && (
                <p className={`contact-feedback contact-feedback--${statusTone}`} role="status">
                  {statusMessage}
                </p>
              )}
            </form>
          </div>

          <div className="contact-stage-wrap">
            <ThreeStage variant="contact" />
          </div>
        </div>

        <SectionNotch fill="#FAF5EB" position="bottom" />
      </div>
    </section>
  );
}
