import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Mail, Github, Linkedin, Terminal } from 'lucide-react';

export const About = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-10">
      <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
         <div className="space-y-6">
             <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                 <img src="https://picsum.photos/400/400" alt="Profile" className="w-full h-full object-cover" />
             </div>
             <div className="flex justify-center gap-4">
                 <Button variant="ghost" size="sm"><Github className="w-5 h-5" /></Button>
                 <Button variant="ghost" size="sm"><Linkedin className="w-5 h-5" /></Button>
                 <Button variant="ghost" size="sm"><Mail className="w-5 h-5" /></Button>
             </div>
         </div>
         
         <div className="space-y-6">
             <h1 className="text-4xl font-bold tracking-tight">Hi, I'm Alex.</h1>
             <h2 className="text-xl text-neutral-500 font-medium">Full Stack Engineer & UI Designer</h2>
             
             <div className="prose prose-neutral dark:prose-invert">
                 <p>
                     I've been building for the web for over 5 years. Currently, I'm focused on the intersection of design systems and developer experience.
                 </p>
                 <p>
                     I believe that the best software is not just functional, but also beautiful and intuitive. My goal is to bridge the gap between complex engineering problems and elegant user interfaces.
                 </p>
                 <p>
                    When I'm not coding, you can find me hiking, reading sci-fi, or tinkering with new AI models.
                 </p>
             </div>

             <div className="pt-4">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Terminal className="w-5 h-5" /> Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                    {['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'GraphQL', 'AWS'].map(tech => (
                        <span key={tech} className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-md text-sm">
                            {tech}
                        </span>
                    ))}
                </div>
             </div>
         </div>
      </div>
      
      {/* Contact Form */}
      <Card className="max-w-2xl mx-auto p-8">
          <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
          <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <input className="flex h-10 w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <input type="email" className="flex h-10 w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400" placeholder="john@example.com" />
                  </div>
              </div>
              <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <textarea className="flex min-h-[120px] w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400" placeholder="Tell me about your project..." />
              </div>
              <Button className="w-full">Send Message</Button>
          </form>
      </Card>
    </div>
  );
};