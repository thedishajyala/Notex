'use client';

import { Menu, Search, Github, Moon, Sun, Command } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/40 dark:bg-slate-950/40 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 transition-colors glass">
      <div className="flex h-20 items-center justify-between px-6 md:px-10">
        <div className="flex items-center gap-6">
          <button className="md:hidden p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800">
            <Menu className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          </button>
          
          <div className="md:hidden">
            <Link href="/" className="flex items-center gap-2 font-black text-2xl tracking-tighter">
              <span className="text-blue-600 font-outfit">Notex</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center relative group">
            <div className="absolute left-4 flex items-center gap-2 pointer-events-none">
              <Search className="w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="pl-12 pr-12 py-3 text-sm bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl w-80 md:w-[400px] focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 transition-all outline-none font-medium"
            />
            <div className="absolute right-4 hidden lg:flex items-center gap-1 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <Command className="w-2.5 h-2.5" />
              <span>K</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link 
            href="https://github.com/dishajyala" 
            target="_blank" 
            className="p-3 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all rounded-2xl hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-slate-200 dark:hover:border-slate-800 shadow-sm"
          >
            <Github className="w-5 h-5" />
          </Link>
          <button className="p-3 text-slate-500 hover:text-amber-500 transition-all rounded-2xl hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-slate-200 dark:hover:border-slate-800 shadow-sm">
            <Sun className="w-5 h-5 dark:hidden" />
            <Moon className="w-5 h-5 hidden dark:block" />
          </button>
          <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2 hidden sm:block" />
          <div className="hidden sm:flex items-center gap-3 pl-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-[2px]">
                <div className="w-full h-full rounded-[14px] bg-white dark:bg-slate-950 flex items-center justify-center text-xs font-black">
                    DJ
                </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
