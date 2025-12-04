import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { posts } from '../data/posts';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Share2 } from 'lucide-react';
import { formatDate } from '../lib/utils';
import { Card } from '../components/ui/Card';

export const PostDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find(p => p.slug === slug);

  if (!post) {
    return <div className="text-center py-20">Post not found.</div>;
  }

  return (
    <article className="max-w-3xl mx-auto space-y-8 pb-20">
      <Link to="/blog">
        <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-neutral-600 dark:hover:text-neutral-300">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to blog
        </Button>
      </Link>
      
      <header className="space-y-6 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-neutral-500">
            <span>{formatDate(post.date)}</span>
            <span>•</span>
            <span>{post.readTime}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {post.title}
        </h1>
        <div className="flex items-center justify-center gap-3 pt-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800" />
            <div className="text-left">
                <p className="text-sm font-medium">{post.author.name}</p>
                <p className="text-xs text-neutral-500">Technical Writer</p>
            </div>
        </div>
      </header>
      
      {post.coverImage && (
          <div className="w-full aspect-[2/1] rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
      )}

      {/* Markdown Content */}
      <div className="prose prose-neutral dark:prose-invert max-w-none prose-lg prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 prose-img:rounded-xl">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <hr className="border-neutral-200 dark:border-neutral-800 my-12" />

      {/* Tags & Share */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
         <div className="flex gap-2">
            {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-full text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    #{tag}
                </span>
            ))}
         </div>
         <Button variant="outline" size="sm" onClick={() => navigator.share?.({ title: post.title, url: window.location.href })}>
            <Share2 className="w-4 h-4 mr-2" /> Share Article
         </Button>
      </div>

      {/* Comments Placeholder */}
      <section className="pt-10">
         <h3 className="text-2xl font-bold mb-6">Comments</h3>
         <Card className="p-8 text-center bg-neutral-50 dark:bg-neutral-900 border-dashed">
            <p className="text-neutral-500 mb-4">Comments are currently disabled for this preview.</p>
            <Button variant="secondary">Sign in to Discuss</Button>
         </Card>
      </section>
    </article>
  );
};