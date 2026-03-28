import Link from 'next/link';
import { BookOpen, Sparkles, Zap, GraduationCap, ArrowRight, Github } from 'lucide-react';
import { getAllPosts } from '@/lib/mdx';

import CreateNoteButton from "@/components/CreateNoteButton";

export default function Home() {
  const posts = getAllPosts();
  
  return (
    <div className="py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center gap-16 mb-24 min-h-[60vh] justify-center">
        <div className="flex-1 space-y-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs font-black uppercase tracking-[0.2em] font-outfit ring-1 ring-blue-500/20 glass">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                The Future of Learning
            </div>
            
            <div className="space-y-4">
              <h1 className="text-7xl md:text-9xl font-black text-slate-900 dark:text-white font-outfit tracking-tighter leading-[0.8] xl:whitespace-nowrap">
                Master <span className="text-blue-600 drop-shadow-[0_0_15px_rgba(37,99,235,0.3)]">CS</span> <br/>
                <span className="text-slate-400/50">Concepts.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Notex is your high-performance workspace for technical growth. 
                Structured, effortless, and built for the modern developer.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
                <div className="scale-110">
                  <CreateNoteButton />
                </div>
                <Link 
                    href="https://github.com/dishajyala" 
                    target="_blank"
                    className="group px-8 py-4 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-bold rounded-2xl transition-all border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 flex items-center gap-3 glass"
                >
                    <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Explorer Repo
                </Link>
            </div>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-950 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                    User
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Join 500+ CS students
              </p>
            </div>
        </div>

        <div className="flex-1 w-full max-w-[450px] relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-[3.5rem] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-1000" />
            <div className="relative aspect-square glass rounded-[3rem] p-1 w-full overflow-hidden border-2 border-slate-200 dark:border-slate-800">
                <div className="w-full h-full bg-slate-50 dark:bg-slate-900/50 rounded-[2.8rem] flex flex-col items-center justify-center text-center p-12 space-y-6">
                  <div className="w-24 h-24 bg-blue-500 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-500/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                      <BookOpen className="w-12 h-12 text-white" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-2xl font-black text-slate-900 dark:text-white font-outfit uppercase tracking-tighter">
                        Knowledge Hub
                    </p>
                    <p className="text-sm font-medium text-slate-400 max-w-[150px] mx-auto">
                        Your personal brain, synchronized.
                    </p>
                  </div>
                  <div className="w-full pt-4 space-y-2">
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full w-2/3 bg-blue-500 rounded-full" />
                    </div>
                    <p className="text-[10px] font-black uppercase text-blue-500 tracking-widest text-left">Recent Progress: 68%</p>
                  </div>
                </div>
            </div>
        </div>
      </div>

      {/* Feature Section */}
      <h2 className="text-xs font-black uppercase tracking-[0.4em] text-blue-500 mb-8 text-center">Core Features</h2>
      <div className="grid md:grid-cols-3 gap-8 mb-24">
        {[
          { icon: <Zap className="w-6 h-6" />, title: "Instant Access", color: "blue", desc: "Markdown-powered notes that load instantly. Focus only on what matters." },
          { icon: <BookOpen className="w-6 h-6" />, title: "Structured Learning", color: "purple", desc: "Core subjects organized for revision and deep technical understanding." },
          { icon: <GraduationCap className="w-6 h-6" />, title: "Ready for Action", color: "amber", desc: "Curated interview prep and edge cases built by developers for developers." }
        ].map((feature, i) => (
          <div key={i} className="bg-white/50 dark:bg-slate-900/50 p-10 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 shadow-sm transition-all hover:shadow-2xl hover:-translate-y-2 group glass">
            <div className={`w-14 h-14 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500`}>
              {feature.icon}
            </div>
            <h3 className="text-2xl font-black mb-4 font-outfit tracking-tight">{feature.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Content Section */}
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-5xl font-black text-slate-900 dark:text-white font-outfit tracking-tighter">Recent Notes</h2>
            <p className="text-slate-500 font-medium">Pick up where you left off.</p>
          </div>
          <Link href="/all" className="text-sm font-bold text-blue-500 hover:underline flex items-center gap-1">
            View all library <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0, 6).map((post) => (
            <Link 
              key={post.slug} 
              href={`/${post.category}/${post.slug}`}
              className="group p-8 bg-white/50 dark:bg-slate-900/30 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-white dark:hover:bg-slate-900 transition-all flex flex-col justify-between min-h-[220px] glass overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                    {post.category}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {post.frontmatter.subcategory || 'General'}
                  </span>
                </div>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors font-outfit leading-tight mb-3">
                  {post.frontmatter.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 font-medium">
                  {post.frontmatter.description}
                </p>
              </div>
              <div className="pt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <span className="text-[10px] font-bold text-slate-400">{post.frontmatter.lastUpdated || 'Today'}</span>
                </div>
                <div className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:bg-blue-500 group-hover:border-blue-500 transition-all">
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-white transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {posts.length === 0 && (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 font-bold font-outfit italic">No notes found. Be the first to create one!</p>
          </div>
        )}
      </div>
    </div>
  );
}
