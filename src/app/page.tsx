import Link from 'next/link';
import { BookOpen, Sparkles, Zap, GraduationCap, ArrowRight } from 'lucide-react';
import { getAllPosts } from '@/lib/mdx';

export default function Home() {
  const posts = getAllPosts();
  
  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <div className="text-center space-y-6 mb-16">
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white font-outfit tracking-tight">
          Your Personal <span className="text-blue-500">CS Hub</span>
        </h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Master Data Structures, Algorithms, and Core Subjects with beautiful, interactive notes.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link 
            href="/dsa/arrays" 
            className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
          >
            Start Learning <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="https://github.com/dishajyala" 
            target="_blank"
            className="px-8 py-3 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-bold rounded-full transition-all border border-slate-200 dark:border-slate-800"
          >
            View GitHub
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3 font-outfit">Fast & Minimal</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            Markdown-powered notes that load instantly. Focus only on what matters: the content.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3 font-outfit">Core Focused</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            OS, DBMS, CN, and DSA — all in one place. Structured for quick revision and deep understanding.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl group">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3 font-outfit">Interview Ready</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            Curated interview questions and edge cases. Built by you, for your success.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Recent Notes</h2>
          <div className="h-px flex-1 mx-8 bg-slate-100 dark:bg-slate-800 hidden md:block"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {posts.map((post) => (
            <Link 
              key={post.slug} 
              href={`/${post.category}/${post.slug}`}
              className="group p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500 mb-1 block">
                  {post.category}
                </span>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                  {post.frontmatter.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                  {post.frontmatter.description}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 translate-x-[-10px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
