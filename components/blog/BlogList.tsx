'use client'

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { POSTS_PER_PAGE } from '@/data/postsPerPage';
import BlogItem from './BlogItem';
import type { BlogItemInfo } from './types';

interface BlogListProps {
  list: BlogItemInfo[];
}

// Survives client-side navigation, so going back from a post keeps the loaded items and scroll position.
// Only written in the browser; a full page load starts from the first batch again.
let loadedCount = POSTS_PER_PAGE;

const BlogList: React.FC<BlogListProps> = ({ list }) => {
  const [visibleCount, setVisibleCount] = useState(() => loadedCount);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const hasMore = visibleCount < list.length;

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    // Re-created after each batch: observe() always reports the initial state,
    // so loading continues if the sentinel is still on screen (e.g. tall viewports).
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadedCount = visibleCount + POSTS_PER_PAGE;
      setVisibleCount(loadedCount);
    });
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [visibleCount, hasMore]);

  if (list.length === 0) {
    return <p className="text-center text-gray-500 dark:text-gray-400">No post to display.</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ol className="relative border-s-0"> {/* Removed border-s from here, handled in item */}
        {list.slice(0, visibleCount).map((info) => (
          <Link key={info.id} href={`/blog/${info.id}`}>
            <BlogItem
              info={info}
            />
          </Link>
        ))}
      </ol>
      {hasMore && (
        <div ref={sentinelRef} className="py-4 text-center text-sm text-gray-500 dark:text-gray-400">
          Loading...
        </div>
      )}
    </div>
  );
};

export default BlogList;
