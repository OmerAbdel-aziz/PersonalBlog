import { BlogPost } from '../types';

export const posts: BlogPost[] = [
  {
    slug: 'getting-started-with-nextjs',
    title: 'Getting Started with Next.js 16 and React Server Components',
    excerpt: 'Explore the cutting-edge features of Next.js 16, focusing on the App Router, Server Actions, and how to build scalable web applications with modern React patterns.',
    date: '2023-10-15',
    readTime: '5 min read',
    tags: ['Next.js', 'React', 'Web Dev'],
    author: { name: 'Alex Dev', avatar: 'https://picsum.photos/64/64' },
    coverImage: 'https://picsum.photos/800/400?random=1',
    content: `
# Getting Started with Next.js

Next.js has revolutionized the way we build React applications. With the introduction of the **App Router**, we now have a more intuitive and powerful way to handle routing, layouts, and data fetching.

## Why Next.js?

1. **Server Components**: Render components on the server by default.
2. **Routing**: File-system based routing that supports nested layouts.
3. **Performance**: Automatic image optimization and code splitting.

\`\`\`javascript
// app/page.tsx
export default function Page() {
  return <h1>Hello, Next.js 16!</h1>
}
\`\`\`

## The Future of Web Development

The shift towards server-first rendering patterns allows for smaller bundle sizes on the client and faster initial page loads. 

> "Next.js gives you the best developer experience with all the features you need for production: hybrid static & server rendering, TypeScript support, smart bundling, route pre-fetching, and more."

Stay tuned for more deep dives into specific features!
    `
  },
  {
    slug: 'ai-ethics-2024',
    title: 'Navigating the Complex Landscape of AI Ethics',
    excerpt: 'As Artificial Intelligence becomes ubiquitous, we must address the ethical implications of bias, privacy, and automation in our codebases and society.',
    date: '2023-11-02',
    readTime: '7 min read',
    tags: ['AI', 'Ethics', 'Tech'],
    author: { name: 'Alex Dev', avatar: 'https://picsum.photos/64/64' },
    coverImage: 'https://picsum.photos/800/400?random=2',
    content: `
# AI Ethics in Modern Engineering

Artificial Intelligence is no longer just a buzzword; it's a tool we use daily. But with great power comes great responsibility.

## Key Concerns

*   **Bias in Algorithms**: How training data shapes model output.
*   **Privacy**: Ensuring user data is protected when using LLMs.
*   **transparency**: Understanding how models make decisions.

### A Code for Ethics

We need to treat ethical considerations as a core part of our CI/CD pipeline, not an afterthought.

\`\`\`python
def check_bias(dataset):
    # Pseudocode for checking dataset balance
    if dataset.imbalance > threshold:
        raise Warning("Dataset shows potential bias")
\`\`\`

Let's build a future where technology serves everyone equally.
    `
  },
  {
    slug: 'building-rest-api',
    title: 'Building a Robust REST API with Node.js',
    excerpt: 'A comprehensive guide to designing RESTful services that are scalable, maintainable, and easy to document using standard industry practices.',
    date: '2023-09-28',
    readTime: '10 min read',
    tags: ['Node.js', 'API', 'Backend'],
    author: { name: 'Alex Dev', avatar: 'https://picsum.photos/64/64' },
    coverImage: 'https://picsum.photos/800/400?random=3',
    content: `
# REST API Best Practices

Building an API is easy. Building a *good* API is hard.

## Core Principles

1.  **Statelessness**: Each request contains all necessary info.
2.  **Resource-Based**: URLs should represent nouns (resources), not verbs.
3.  **Standard Methods**: GET, POST, PUT, DELETE.

## Example Route Structure

\`\`\`json
GET /api/v1/users
POST /api/v1/users
GET /api/v1/users/:id
\`\`\`

Always version your API to prevent breaking changes for your clients.
    `
  },
  {
    slug: 'tailwind-tricks',
    title: 'Mastering Tailwind CSS for Modern UI',
    excerpt: 'Discover advanced Tailwind techniques to speed up your workflow and create beautiful, responsive designs without leaving your HTML.',
    date: '2023-12-05',
    readTime: '4 min read',
    tags: ['CSS', 'Tailwind', 'Design'],
    author: { name: 'Alex Dev', avatar: 'https://picsum.photos/64/64' },
    content: `
# Why Tailwind?

Tailwind CSS is a utility-first CSS framework packed with classes like \`flex\`, \`pt-4\`, \`text-center\` and \`rotate-90\` that can be composed to build any design, directly in your markup.

## Customizing your Theme

You can easily extend the default theme in \`tailwind.config.js\`.

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-blue': '#1da1f2',
      }
    }
  }
}
\`\`\`

This allows for a consistent design system across your entire application.
    `
  },
  {
    slug: 'react-hooks-deep-dive',
    title: 'A Deep Dive into React Hooks',
    excerpt: 'Understanding the lifecycle of useEffect, the power of useMemo, and how to write your own custom hooks for cleaner component logic.',
    date: '2024-01-10',
    readTime: '8 min read',
    tags: ['React', 'Hooks', 'Frontend'],
    author: { name: 'Alex Dev', avatar: 'https://picsum.photos/64/64' },
    content: `
# React Hooks: Beyond the Basics

Hooks allow you to use state and other React features without writing a class.

## The Dependency Array

The second argument to \`useEffect\` is critical.

\`\`\`javascript
useEffect(() => {
  const subscription = props.source.subscribe();
  return () => {
    // Clean up the subscription
    subscription.unsubscribe();
  };
}, [props.source]);
\`\`\`

Always ensure you include all variables used inside the effect in the dependency array to avoid stale closures.
    `
  }
];