import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { posts } from '../data/posts';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { formatDate } from '../lib/utils';

export const Home = () => {
  const recentPosts = posts.slice(0, 5);

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto space-y-6"
        >
          <div className="inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-1 text-sm font-medium text-neutral-600 dark:text-neutral-300">
             <span>🚀 v2.0 is now live</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Engineering the Future, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-500 to-neutral-900 dark:from-neutral-400 dark:to-white">
              One Line at a Time.
            </span>
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Welcome to my digital garden. I write about React, AI, Systems Engineering, and the subtle art of building beautiful user interfaces.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Link to="/blog">
                <Button size="lg">Read the Blog</Button>
            </Link>
            <Link to="/about">
                <Button variant="outline" size="lg">More About Me</Button>
            </Link>
          </div>
        </motion.div>
        
        {/* Decorative background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[800px] h-[400px] bg-gradient-to-tr from-blue-50 to-neutral-50 dark:from-neutral-900 dark:to-neutral-950 opacity-50 blur-3xl rounded-full pointer-events-none" />
      </section>

      {/* Featured Posts */}
      <section className="space-y-12">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Latest Insights</h2>
          <Link to="/blog">
            <Button variant="ghost" className="group">
              View all <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post, index) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="block h-full">
              <Card className="h-full flex flex-col group">
                 <div className="aspect-video w-full overflow-hidden rounded-md mb-4 bg-neutral-100 dark:bg-neutral-900 relative">
                     {post.coverImage && (
                        <img 
                            src={post.coverImage} 
                            alt={post.title} 
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                        />
                     )}
                 </div>
                 <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                        <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {formatDate(post.date)}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {post.readTime}
                        </span>
                    </div>
                    <h3 className="text-xl font-semibold leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {post.title}
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm line-clamp-3">
                        {post.excerpt}
                    </p>
                 </div>
                 <div className="mt-4 flex gap-2">
                    {post.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-md text-xs font-medium text-neutral-600 dark:text-neutral-300">
                            #{tag}
                        </span>
                    ))}
                 </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section>
          <Card className="p-12 text-center bg-neutral-900 text-white dark:bg-neutral-100 dark:text-black">
              <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
              <p className="text-neutral-400 dark:text-neutral-600 mb-8 max-w-lg mx-auto">
                  Join 5,000+ engineers receiving weekly insights on frontend architecture and design systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1 px-4 py-3 rounded-lg bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white dark:text-black dark:border-neutral-300"
                  />
                  <Button variant="primary" className="bg-white text-black hover:bg-neutral-200 dark:bg-black dark:text-white dark:hover:bg-neutral-800">
                      Subscribe
                  </Button>
              </div>
          </Card>
      </section>
    </div>
  );
};