import React, { useRef, useState } from 'react';
import { CheckCircle2, LoaderCircle, Mail, Send } from 'lucide-react';
import { callNewsletterApi, isNewsletterConfigured } from '../lib/newsletterApi';
import './Newsletter.css';

const Newsletter = () => {
  const [formData, setFormData] = useState({ name: '', email: '', consent: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const isSubmittingRef = useRef(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmittingRef.current || !isNewsletterConfigured) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setStatus(null);

    try {
      const result = await callNewsletterApi({
        action: 'subscribe',
        name: formData.name.trim(),
        email: formData.email.trim(),
        consent: formData.consent,
      });
      setFormData({ name: '', email: '', consent: false });
      setStatus({
        type: 'success',
        message: result.message || 'Thanks for subscribing to portfolio updates.',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error
          ? error.message
          : 'Your subscription could not be submitted. Please try again.',
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section id="newsletter" className="section newsletter-section reveal">
      <h2 className="section-title">
        <span className="text-gradient">Portfolio Updates</span>
      </h2>

      <div className="newsletter-card glass-card">
        <div className="newsletter-intro">
          <div className="newsletter-icon" aria-hidden="true">
            <Mail size={24} />
          </div>
          <div>
            <h3>Stay in the loop</h3>
            <p>
              Get occasional updates about new projects, certifications, achievements, skills, and experience.
            </p>
          </div>
        </div>

        <form className="newsletter-form contact-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
          <div className="newsletter-fields">
            <div className="form-group">
              <label htmlFor="newsletter-name">Name</label>
              <input
                autoComplete="name"
                disabled={isSubmitting}
                id="newsletter-name"
                maxLength={100}
                name="name"
                onChange={(event) => setFormData((previous) => ({ ...previous, name: event.target.value }))}
                placeholder="Your name"
                required
                value={formData.name}
              />
            </div>
            <div className="form-group">
              <label htmlFor="newsletter-email">Email</label>
              <input
                autoComplete="email"
                disabled={isSubmitting}
                id="newsletter-email"
                maxLength={254}
                name="email"
                onChange={(event) => setFormData((previous) => ({ ...previous, email: event.target.value }))}
                placeholder="you@example.com"
                required
                type="email"
                value={formData.email}
              />
            </div>
          </div>

          <label className="newsletter-consent">
            <input
              checked={formData.consent}
              disabled={isSubmitting}
              name="consent"
              onChange={(event) => setFormData((previous) => ({ ...previous, consent: event.target.checked }))}
              required
              type="checkbox"
            />
            <span>
              I agree to receive occasional portfolio updates by email. I can unsubscribe at any time.
            </span>
          </label>

          {!isNewsletterConfigured && (
            <p className="newsletter-not-configured" role="status">
              Newsletter sign-up is unavailable because its Apps Script endpoint is missing or invalid.
            </p>
          )}

          <button
            className="btn btn-primary submit-btn newsletter-submit"
            disabled={isSubmitting || !isNewsletterConfigured}
            type="submit"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle className="form-spinner" size={18} aria-hidden="true" />
                Subscribing...
              </>
            ) : (
              <>
                <Send size={18} aria-hidden="true" />
                Subscribe
              </>
            )}
          </button>
        </form>

        {status && (
          <div
            className={`form-status form-status-${status.type} newsletter-status`}
            role={status.type === 'error' ? 'alert' : 'status'}
            aria-live={status.type === 'error' ? 'assertive' : 'polite'}
          >
            {status.type === 'success' && <CheckCircle2 size={18} aria-hidden="true" />}
            <span>{status.message}</span>
          </div>
        )}

        <p className="newsletter-privacy-note">
          Please confirm your email before updates are sent. Every update email includes an unsubscribe link.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
