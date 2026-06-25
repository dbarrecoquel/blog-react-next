'use client';

import { useBlog } from '@/context/blog.context';
import { getCategoryColor, getCategoryImage } from '@/components/categoryUtils';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import { use } from 'react';
export default function BlogDetailPage({ params }: { params:  Promise<{ id: string }> }) {
  const { getPostById, loading, posts } = useBlog();
  const { id } = use(params);
  const postId = parseInt(id, 10);

  if (loading) {
    return (
      <div className={styles.loadingWrapper}>
        <div className={styles.skeletonHero} />
        <div className={styles.skeletonContent}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={styles.skeletonLine} style={{ width: i % 3 === 2 ? '60%' : '100%' }} />
          ))}
        </div>
      </div>
    );
  }

  const post = getPostById(postId);

  if (!post && posts.length > 0) {
    notFound();
  }

  if (!post) return null;

  const color = getCategoryColor(post.category);
  const image = getCategoryImage(post.category);

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Generate a fuller body from the placeholder content
  const paragraphs = [
    post.content,
    'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
    'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.',
    'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.',
  ];

  return (
    <article className={styles.article}>
      <div className={styles.heroImage} style={{ '--cat-color': color } as React.CSSProperties}>
        <img src={image} alt={post.title} className={styles.heroImg} />
        <div className={styles.heroOverlay} />
      </div>

      <div className={styles.content}>
        <div className={styles.breadcrumb}>
          <Link href="/" className={styles.breadcrumbLink}>← All articles</Link>
          <span className={styles.breadcrumbSep}>/</span>
          <span className={styles.breadcrumbCat} style={{ color }}>{post.category}</span>
        </div>

        <header className={styles.header}>
          <span className={styles.catLabel} style={{ color, borderColor: color }}>
            {post.category}
          </span>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <div className={styles.authorAvatar}>{post.author.charAt(0)}</div>
            <div className={styles.metaText}>
              <span className={styles.author}>By {post.author}</span>
              <span className={styles.date}>{formattedDate}</span>
            </div>
          </div>
        </header>

        <div className={styles.body}>
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <footer className={styles.footer}>
          <Link href="/" className={styles.backBtn}>
            ← Back to all articles
          </Link>
        </footer>
      </div>
    </article>
  );
}