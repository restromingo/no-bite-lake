import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import styles from './Footer.module.css';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__content}>
        <div className={styles.footer__info}>
          <span className={styles.footer__version}>v0.6.0-beta</span>
          <span className={styles.footer__divider}>|</span>
          <span className={styles.footer__copyright}>
            © {currentYear} No Bite Lake · unofficial fork, not affiliated with
            Atmosphoria Software or the official Fishoria project
          </span>
        </div>

        <div className={styles.footer__line} />

        <div className={styles.footer__links}>
          <Link to="/privacy" className={styles.footer__link}>
            {t('footer.privacy')}
          </Link>
          <Link to="/terms" className={styles.footer__link}>
            {t('footer.terms')}
          </Link>
          <a
            href="https://github.com/restromingo/no-bite-lake"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footer__link}
          >
            {t('footer.github')}
          </a>
        </div>
      </div>
    </footer>
  );
}
