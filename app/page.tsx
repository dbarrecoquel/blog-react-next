import CategoryFilter from '@/components/category-filter/category-filter';
import BlogList from '@/components/blog/blog-list';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>The Editorial</p>
          <h1 className={styles.headline}>
            Ideas worth<br />
            <em>reading.</em>
          </h1>
          <p className={styles.sub}>
            Curated perspectives on technology, culture, science, and beyond.
          </p>
        </div>
      </section>

      <CategoryFilter />
      <BlogList />
    </>
  );
}