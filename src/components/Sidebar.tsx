'use client';

import Link from 'next/link';
import { Book, Code, Terminal, Layers, FileText, ChevronRight, Hash, Sparkles } from 'lucide-react';
import { getPostsByCategory, Post } from '@/lib/mdx';
import CreateNoteButton from './CreateNoteButton';

interface CategoryGroup {
  [key: string]: Post[];
}

export default function Sidebar() {
  const categories = [
    { name: 'DSA', slug: 'dsa', icon: <Code className="w-4 h-4" /> },
    { name: 'Core Subjects', slug: 'core', icon: <Terminal className="w-4 h-4" /> },
    { name: 'Interview', slug: 'interview', icon: <Layers className="w-4 h-4" /> },
    { name: 'Revision', slug: 'revision', icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-80 bg-white/50 dark:bg-slate-950/50 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 overflow-y-auto hidden md:block glass relative z-20">
      <div className="p-8 pb-10">
        <Link href="/" className="flex items-center gap-3 font-black text-3xl text-slate-900 dark:text-white font-outfit tracking-tighter group">
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:rotate-12 transition-transform">
            <Book className="w-6 h-6 text-white" />
          </div>
          <span className="group-hover:text-blue-600 transition-colors">Notex</span>
        </Link>
      </div>
      
      <nav className="px-6 pb-12 space-y-10">
        <div className="px-2">
            <CreateNoteButton />
        </div>
        
        <div className="space-y-10">
            {categories.map((category) => {
            const posts = getPostsByCategory(category.slug);
            
            // Group by subcategory
            const groups: CategoryGroup = {};
            posts.forEach((post) => {
                const sub = post.frontmatter.subcategory || 'General';
                if (!groups[sub]) groups[sub] = [];
                groups[sub].push(post);
            });

            return (
                <div key={category.slug} className="space-y-4">
                <Link 
                    href={`/${category.slug}`}
                    className="flex items-center gap-2 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[3px] mb-2 px-3 hover:text-blue-500 transition-colors"
                >
                    <span className="w-6 h-6 bg-slate-100 dark:bg-slate-900 rounded-lg flex items-center justify-center">
                        {category.icon}
                    </span>
                    {category.name}
                </Link>
                
                <div className="space-y-6">
                    {posts.length > 0 ? (
                    Object.entries(groups).map(([subName, subPosts]) => (
                        <div key={subName} className="space-y-2">
                        {subName !== 'General' && subName !== null && (
                            <h4 className="text-[9px] text-slate-400 font-black uppercase tracking-[2px] px-3 flex items-center gap-2 opacity-70">
                                <Sparkles className="w-2.5 h-2.5 text-blue-500" />
                                {subName}
                            </h4>
                        )}
                        <ul className="space-y-1">
                            {subPosts.map((post) => (
                            <li key={post.slug}>
                                <Link 
                                href={`/${category.slug}/${post.slug}`}
                                className="flex items-center justify-between px-3 py-2 text-sm font-medium rounded-xl text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-900 hover:text-blue-600 dark:hover:text-white transition-all group/item hover:shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
                                >
                                <span className="truncate">{post.frontmatter.title}</span>
                                <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover/item:opacity-100 translate-x-[-4px] group-hover/item:translate-x-0 transition-all text-blue-500" />
                                </Link>
                            </li>
                            ))}
                        </ul>
                        </div>
                    ))
                    ) : (
                    <div className="px-3 py-4 bg-slate-100/50 dark:bg-slate-900/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center">
                        <p className="text-[10px] text-slate-400 italic">No notes yet</p>
                    </div>
                    )}
                </div>
                </div>
            );
            })}
        </div>
      </nav>
    </aside>
  );
}
