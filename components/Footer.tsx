import React from 'react';

export const Footer = () => {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-20 py-10 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="font-bold text-lg text-neutral-900 dark:text-white">LuxeLog</span>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Built with React, Tailwind & LuxeUI vibes.
          </p>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">Twitter</a>
          <a href="#" className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">GitHub</a>
          <a href="#" className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};