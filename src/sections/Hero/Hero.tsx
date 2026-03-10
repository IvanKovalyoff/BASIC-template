import styles from './Hero.module.scss';
import heroImage from '@/assets/hero/images/hero.webp';
import { site, SECTION_IDS } from '@/data/site';

export default function Hero() {
  return (
    <section id="top">
      <div className="container">
        <div className={styles.hero}>
          <div className={styles.hero_content}>
            <p className={styles.hero_kicker}>{site.hero.kicker}</p>
            <h1 className={styles.hero_title}>{site.hero.title}</h1>
            <p className={styles.hero_lead}>{site.hero.lead}</p>
            <div className={styles.hero_actions}>
              <a className={styles.hero_actions_primary} href={site.hero.ctaHref}>
                {site.hero.ctaLabel}
              </a>
              {/* Secondary button — links to the first main section */}
              <a className={styles.hero_actions_secondary} href={`#${SECTION_IDS.offer}`}>
                See our offer
              </a>
            </div>
          </div>
          <div className={styles.media} aria-hidden="true">
            <div className={styles.mediaCard}>
              <img
                className={styles.image}
                src={heroImage}
                alt=""
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
