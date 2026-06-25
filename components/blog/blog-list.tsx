'use client';

import { useBlog } from '@/context/blog.context';
import BlogListItem from './blog-list-item';
import styles from './blog-list.module.css';

export default function BlogList() {
  const { filteredPosts, loading, error, selectedCategory } = useBlog();
console.log('loading:', loading, 'filteredPosts:', filteredPosts.length, 'selectedCategory:', selectedCategory);
  if (loading) {
    return (
      <div className={styles.stateWrapper}>
        <div className={styles.skeletonGrid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={`${styles.skeleton} ${i === 0 ? styles.skeletonFeatured : ''}`} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.stateWrapper}>
        <div className={styles.errorBox}>
          <span className={styles.errorIcon}>⚠</span>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (filteredPosts.length === 0) {
    return (
      <div className={styles.stateWrapper}>
        <p className={styles.empty}>No articles in <strong>{selectedCategory}</strong> yet.</p>
      </div>
    );
  }

  const [first, ...rest] = filteredPosts;

  return (
    <div className={styles.grid}>
      <BlogListItem post={first} featured />
      {rest.map(post => (
        <BlogListItem key={post.id} post={post} />
      ))}
    </div>
  );
}