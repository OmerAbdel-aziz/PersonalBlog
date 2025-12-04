import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Fuse from 'fuse.js';
import { posts } from '../data/posts';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { formatDate } from '../lib/utils';
import { Search, X } from 'lucide-react';

export const BlogList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Extract all unique tags
  const allTags = Array.from(new Set(posts.flatMap(post => post.tags)));

  // Configure Fuse.js
  const fuse = useMemo(() => new Fuse(posts, {
    keys: ['title', 'excerpt', 'tags', 'content'],
    threshold: 0.3,
  }), []);

  const filteredPosts = useMemo(() => {
    let results = posts;

    if (searchQuery) {
      results = fuse.search(searchQuery).map(result => result.item);
    }

    if (selectedTag) {
      results = results.filter(post => post.tags.includes(selectedTag));
    }

    return results;
  }, [searchQuery, selectedTag, fuse]);

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">The Archives</h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-lg">
            Thoughts, tutorials, and rants about software engineering.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-6 sticky top-20 z-30 bg-neutral-50/90 dark:bg-neutral-950/90 backdrop-blur-sm py-4 -mx-4 px-4 border-b border-transparent transition-all">
         <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
            <Input 
                placeholder="Search posts..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
                <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                    <X className="w-4 h-4" />
                </button>
            )}
         </div>
         
         <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm font-medium text-neutral-500 mr-2">Filter by:</span>
            {allTags.map(tag => (
                <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        selectedTag === tag 
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-black' 
                        : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                >
                    {tag}
                </button>
            ))}
         </div>
      </div>

      {/* Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
         {filteredPosts.length > 0 ? (
             filteredPosts.map(post => (
                <Link key={post.slug} to={`/blog/${post.slug}`}>
                    <Card className="h-full flex flex-col hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors">
                        <div className="space-y-3">
                            <span className="text-xs font-mono text-neutral-500">{formatDate(post.date)}</span>
                            <h2 className="text-xl font-bold leading-snug">{post.title}</h2>
                            <p className="text-neutral-600 dark:text-neutral-400 text-sm line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="flex flex-wrap gap-2 pt-2">
                                {post.tags.map(tag => (
                                    <span key={tag} className="text-xs text-neutral-500">#{tag}</span>
                                ))}
                            </div>
                        </div>
                    </Card>
                </Link>
             ))
         ) : (
             <div className="col-span-full text-center py-20">
                 <p className="text-neutral-500">No posts found matching your criteria.</p>
                 <Button 
                    variant="ghost" 
                    className="mt-4"
                    onClick={() => { setSearchQuery(''); setSelectedTag(null); }}
                 >
                    Clear Filters
                 </Button>
             </div>
         )}
      </div>
    </div>
  );
};