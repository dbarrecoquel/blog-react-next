'use client';

import { useBlog } from '@/context/blog.context';
import styles from './category-filter.module.css';

export default function CategoryFilter() {
  const { categories, selectedCategory, setSelectedCategory, filteredPosts, loading } = useBlog();

  if (loading) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.scrollArea}>
        {categories.map(cat => (
          <button
            key={cat}
            className={`${styles.pill} ${selectedCategory === cat ? styles.active : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
            {cat === selectedCategory && (
              <span className={styles.count}>{filteredPosts.length}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}