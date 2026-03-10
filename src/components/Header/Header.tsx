import { useEffect, useState } from 'react';
import styles from './Header.module.scss';
import logo from '@/assets/header/pictures/logo.svg';
import { site, SECTION_IDS } from '@/data/site';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;
    if (isOpen) {
      body.classList.add('no-scroll');
      html.classList.add('no-scroll');
    } else {
      body.classList.remove('no-scroll');
      html.classList.remove('no-scroll');
    }
    return () => {
      body.classList.remove('no-scroll');
      html.classList.remove('no-scroll');
    };
  }, [isOpen]);

  // Auto-close the mobile menu when viewport reaches desktop width
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const closeIfDesktop = () => { if (mq.matches) setIsOpen(false); };
    closeIfDesktop();

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', closeIfDesktop);
      return () => mq.removeEventListener('change', closeIfDesktop);
    }

    // Legacy Safari fallback
    const legacyMq = mq as unknown as {
      addListener: (cb: () => void) => void;
      removeListener: (cb: () => void) => void;
    };
    legacyMq.addListener(closeIfDesktop);
    return () => legacyMq.removeListener(closeIfDesktop);
  }, []);

  return (
    <header className={styles.header} id="top">
      <div className={styles.header_content}>
        {/* Brand logo — links back to the top of the page */}
        <a href="#top" className={styles.header_brand} aria-label="Back to top">
          <img src={logo} alt={site.hero.title} className={styles.header_logo} />
        </a>

        {/* Desktop navigation */}
        <nav className={styles.header_navDesktop} aria-label="Main navigation">
          {site.nav.items.map((it) => (
            <a key={it.id} href={`#${it.id}`} className={styles.header_navLink}>
              {it.label}
            </a>
          ))}
          {/* Primary CTA — phone call button */}
          <a className={styles.header_button} href={site.contact.phone.href}>
            Call us now {/* ← REPLACE label if needed */}
          </a>
        </nav>

        {/* Mobile burger button */}
        <button
          type="button"
          className={styles.header_burger}
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        />

        {/* Mobile slide-in menu */}
        <aside
          id="mobile-menu"
          className={`${styles.menu} ${isOpen ? styles.menu_is_open : ''}`}
          aria-hidden={!isOpen}
        >
          <div className={styles.menu_top}>
            <img src={logo} alt={site.hero.title} className={styles.menu_top_brand} />
            <button
              type="button"
              className={styles.menu_top_closeBtn}
              onClick={close}
              aria-label="Close menu"
            />
          </div>
          <div className={styles.menu_bottom}>
            <nav className={styles.menu_navigation} aria-label="Mobile navigation">
              {site.nav.items.map((it) => (
                <a
                  key={it.id}
                  href={`#${it.id}`}
                  className={styles.menu_navigation_link}
                  onClick={close}
                >
                  {it.label}
                </a>
              ))}
              <a
                className={styles.menu_navigation_phoneLink}
                href={`#${SECTION_IDS.contact}`}
                onClick={close}
              >
                Get in touch {/* ← REPLACE label if needed */}
              </a>
            </nav>
          </div>
        </aside>
      </div>
    </header>
  );
}
