import { FormEvent, useState } from 'react';
import styles from './Contact.module.scss';
import { site, SECTION_IDS } from '@/data/site';

export default function Contact() {
  const [touched, setTouched] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const isFormValid =
    name.trim() !== '' && email.trim() !== '' && message.trim() !== '' && consent;

  const onSubmit = (_e: FormEvent<HTMLFormElement>) => {
    setTouched(true);
    // Netlify Forms handles submission via standard form POST — do NOT preventDefault().
  };

  return (
    <section id={SECTION_IDS.contact}>
      <div className={`container ${styles.contact}`}>
        <div className={styles.contact_head}>
          <h2 className={styles.contact_head_title}>{site.contact.title}</h2>
          <p className={`muted ${styles.contact_head_desc}`}>{site.contact.description}</p>
        </div>

        <div className={styles.grid}>
          {/* ── Contact info + map ── */}
          <div className={`card ${styles.info}`}>
            <h3 className={styles.title}>Contact details</h3>

            <ul className={styles.list}>
              <li>
                <span className={styles.label}>Phone</span>
                <a href={site.contact.phone.href} className={styles.link}>
                  {site.contact.phone.display}
                </a>
              </li>
              <li>
                <span className={styles.label}>E-mail</span>
                <a href={`mailto:${site.contact.email}`} className={styles.link}>
                  {site.contact.email}
                </a>
              </li>
              <li>
                <span className={styles.label}>Address</span>
                <span>{site.contact.address}</span>
              </li>
            </ul>

            <div className={styles.mapWrap}>
              <iframe
                title="Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={site.contact.mapEmbedUrl}
              />
            </div>
          </div>

          {/* ── Contact form ── */}
          <div className={`card ${styles.formCard}`}>
            <h3 className={styles.title}>Send a message</h3>

            <form
              name={site.contact.form.name}
              method="POST"
              data-netlify="true"
              action={site.contact.form.thanksPath}
              onSubmit={onSubmit}
            >
              {/* Required hidden field for Netlify Forms */}
              <input type="hidden" name="form-name" value={site.contact.form.name} />

              {/* Honeypot anti-spam field */}
              <p className="sr-only">
                <label>
                  Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                </label>
              </p>

              <label className={styles.field}>
                <span>Name</span>
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className={styles.field}>
                <span>E-mail</span>
                <input
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <label className={styles.field}>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="How can we help you?"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              {/* GDPR / Privacy consent checkbox */}
              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  name="privacy-consent"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  I consent to the processing of my personal data in accordance with the{' '}
                  <a href="/privacy.html">Privacy Policy</a>.*
                </span>
              </label>

              {/*
               * GDPR information clause — required under EU law.
               * ← REPLACE with your company's actual legal details.
               */}
              <p className={styles.klauzula} aria-live={touched ? 'polite' : 'off'}>
                The data controller is <strong>{site.company.fullName}</strong> (
                {site.company.address}, {site.company.postalCode} {site.company.city}). Contact:{' '}
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>. Personal data
                submitted via this form is processed for the purpose of handling your enquiry (Art.
                6(1)(b) GDPR). Data may be entrusted to the hosting and form service provider
                (Netlify). Retention period: 12 months or until the correspondence ends. More:{' '}
                <a href="/privacy.html">Privacy Policy</a>.
              </p>

              <button type="submit" className={styles.form_btn} disabled={!isFormValid}>
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
