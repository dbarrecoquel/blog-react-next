const categoryColors: Record<string, string> = {
  Technology: '#4A9EFF',
  'Health & Fitness': '#52D49B',
  'Food & Cooking': '#FF8C42',
  Travel: '#B66EFF',
  Books: '#FF6B6B',
  'Health & Wellness': '#52D49B',
  Science: '#00D4D4',
  Business: '#E8C547',
  History: '#C9A96E',
  'Self-Improvement': '#FF6B9D',
  'Art & Culture': '#FF8C42',
  Psychology: '#B66EFF',
  Fashion: '#FF6B6B',
};

export function getCategoryColor(category: string): string {
  return categoryColors[category] || '#888880';
}

const categoryImages: Record<string, string> = {
  Technology: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
  'Health & Fitness': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  'Food & Cooking': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
  Travel: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
  Books: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
  'Health & Wellness': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
  Science: 'https://images.unsplash.com/photo-1532094349884-543559059ca0?w=800&q=80',
  Business: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
  History: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
  'Self-Improvement': 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
  'Art & Culture': 'https://images.unsplash.com/photo-1541367777708-7905fe3296c0?w=800&q=80',
  Psychology: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  Fashion: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
};

const defaultImage = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80';

export function getCategoryImage(category: string): string {
  return categoryImages[category] || defaultImage;
}