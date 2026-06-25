'use client';

import Link from 'next/link';
import styles from './header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark}>L</span>
          <span className={styles.logoText}>LUMINARY</span>
        </Link>
        <span className={styles.tagline}>The Editorial</span>
      </div>
    </header>
  );
}