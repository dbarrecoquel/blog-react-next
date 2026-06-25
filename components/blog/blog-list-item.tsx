'use client';

import Link from 'next/link';
import { Blog } from '@/models/blog/blog.model';
import { getCategoryColor, getCategoryImage } from '@/components/categoryUtils';
import styles from './blog-list-item.module.css';

interface Props {
  post: Blog;
  featured?: boolean;
}

export default function BlogListItem({ post, featured = false }: Props) {
  const color = getCategoryColor(post.category);
  const image = getCategoryImage(post.category);

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link
      href={`/blog/${post.id}`}
      className={`${styles.card} ${featured ? styles.featured : ''}`}
      style={{ '--cat-color': color } as React.CSSProperties}
    >
      <div className={styles.imageWrapper}>
        <img src={image} alt={post.title} className={styles.image} />
        <div className={styles.imageOverlay} />
        <span className={styles.categoryBadge} style={{ color }}>
          {post.category}
        </span>
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{post.title}</h2>
        <p className={styles.excerpt}>{post.content}</p>
        <div className={styles.meta}>
          <div className={styles.authorAvatar}>
            {post.author.charAt(0)}
          </div>
          <div className={styles.metaText}>
            <span className={styles.author}>{post.author}</span>
            <span className={styles.date}>{formattedDate}</span>
          </div>
          <span className={styles.readMore}>Read →</span>
        </div>
      </div>
    </Link>
  );
}