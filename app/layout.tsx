import type { Metadata } from 'next';
import './globals.css';
import { BlogProvider } from '@/context/blog.context';
import Header from '@/components/common/header';

export const metadata: Metadata = {
  title: 'Luminary — The Editorial',
  description: 'Curated reads across technology, culture, and the world.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <BlogProvider>
          <Header />
          <main>{children}</main>
        </BlogProvider>
      </body>
    </html>
  );
}