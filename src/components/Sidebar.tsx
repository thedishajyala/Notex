import Link from 'next/link';
import { Book, Code, Terminal, Layers, FileText, ChevronRight, Hash } from 'lucide-react';
import { getPostsByCategory, Post } from '@/lib/mdx';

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
    <aside className="w-72 bg-slate-900 border-r border-slate-800 h-screen sticky top-0 overflow-y-auto hidden md:block">
      <div className="p-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-white font-outfit">
          <div className="w-8 h-8 bg-blue-500 rounded-xl flex items-center justify-center">
            <Book className="w-5 h-5 text-white" />
          </div>
          <span>Notex</span>
        </Link>
      </div>
      
      <nav className="px-6 pb-12 space-y-8">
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
                className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-[2px] mb-2 px-1 hover:text-blue-400 transition-colors"
              >
                {category.icon}
                {category.name}
              </Link>
              
              <div className="space-y-4">
                {posts.length > 0 ? (
                  Object.entries(groups).map(([subName, subPosts]) => (
                    <div key={subName} className="space-y-1">
                      {subName !== 'General' && subName !== null && (
                        <h4 className="text-[10px] text-slate-600 font-bold uppercase tracking-wider px-2 py-1 flex items-center gap-1.5 opacity-60">
                          <Hash className="w-2.5 h-2.5" />
                          {subName}
                        </h4>
                      )}
                      <ul className="space-y-0.5">
                        {subPosts.map((post) => (
                          <li key={post.slug}>
                            <Link 
                              href={`/${category.slug}/${post.slug}`}
                              className="flex items-center justify-between px-3 py-1.5 text-sm rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all group border border-transparent hover:border-slate-800"
                            >
                              <span className="truncate">{post.frontmatter.title}</span>
                              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                ) : (
                  <p className="px-3 py-2 text-[10px] text-slate-600 italic">No notes yet</p>
                )}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
