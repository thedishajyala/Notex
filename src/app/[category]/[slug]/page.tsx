import { getPostBySlug, getAllPosts } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { Calendar, Tag, Sparkles } from "lucide-react";
import NoteEditor from "@/components/NoteEditor";

interface PageProps {
  params: {
    category: string;
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}

export default async function NotePage({ params }: PageProps) {
  const { category, slug } = await params;

  try {
    const post = getPostBySlug(slug, category);
    if (!post) return notFound();

    return (
      <article className="py-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 relative">
        <header className="mb-16 space-y-8 relative p-12 glass rounded-[3rem] border border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full uppercase text-[10px] font-black tracking-widest shadow-lg shadow-blue-600/20">
              {category}
            </span>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-900 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400 border border-slate-200 dark:border-slate-800">
              <Sparkles className="w-3 h-3 text-blue-500" />
              <span>{post.frontmatter.subcategory || 'General'}</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[0.9] font-outfit tracking-tighter drop-shadow-sm">
              {post.frontmatter.title}
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed font-medium">
              {post.frontmatter.description}
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-slate-200/50 dark:border-slate-800/50 text-sm text-slate-500 font-medium font-outfit">
            <div className="flex items-center gap-2 group cursor-default">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center border border-slate-200 dark:border-slate-800 group-hover:bg-blue-500/10 transition-colors">
                <Calendar className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
              </div>
              <span>Updated {post.frontmatter.lastUpdated || 'Recently'}</span>
            </div>
            
            <div className="flex -space-x-2">
              {[1, 2].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-950 bg-slate-200 dark:bg-slate-800" />
              ))}
            </div>
          </div>
        </header>

        <div className="mb-10">
          <NoteEditor 
              slug={slug} 
              category={category} 
              initialContent={post.content || ''} 
              initialFrontmatter={post.frontmatter} 
          />
        </div>

        <div className="relative group/content">
          <div className="absolute -inset-1 bg-gradient-to-tr from-blue-500/5 to-purple-500/5 rounded-[3rem] blur-xl opacity-0 group-hover/content:opacity-100 transition-opacity duration-1000" />
          <div className="relative prose-container prose prose-slate dark:prose-invert prose-blue max-w-none glass rounded-[3rem] p-10 md:p-16 border border-slate-200/50 dark:border-slate-800/50 shadow-sm prose-headings:font-outfit prose-pre:p-0 prose-pre:bg-transparent prose-pre:overflow-visible prose-p:text-lg prose-p:leading-relaxed prose-li:text-lg transition-all duration-300">
            {post.content ? (
              <MDXRemote source={post.content} />
            ) : (
              <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
                <p className="text-slate-500 italic font-medium">This note is currently empty.</p>
                <p className="text-sm text-slate-400 mt-2">Bring your wisdom to life by clicking the Edit button.</p>
              </div>
            )}
          </div>
        </div>
        
        <footer className="mt-24 pt-12 border-t border-slate-200 dark:border-slate-800 text-center pb-20">
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-slate-50 dark:bg-slate-900 rounded-full text-slate-500 text-xs font-black uppercase tracking-widest border border-slate-200 dark:border-slate-800">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Keep learning and building
            </div>
        </footer>
      </article>
    );
  } catch (error) {
    return notFound();
  }
}
