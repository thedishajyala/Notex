'use client';

import { Menu, Search, Github, Moon, Sun } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
          <button className="md:hidden p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Menu className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          </button>
          
          <div className="md:hidden">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <span className="text-blue-500 font-outfit">Notex</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center relative group">
            <Search className="absolute left-3 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search concepts... (⌘K)" 
              className="pl-10 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-900 border-none rounded-full w-64 md:w-80 focus:ring-2 focus:ring-blue-500 bg-transparent transition-all outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Link 
            href="https://github.com/dishajyala" 
            target="_blank" 
            className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Github className="w-5 h-5" />
          </Link>
          <button className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
            <Moon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
