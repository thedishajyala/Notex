import { getPostsByCategory } from "@/lib/mdx";
import Link from "next/link";
import { ArrowRight, Book, Clock, Sparkles } from "lucide-react";
import CreateNoteButton from "@/components/CreateNoteButton";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const posts = getPostsByCategory(category);

  return (
    <div className="py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="mb-20 flex flex-col lg:flex-row lg:items-center justify-between gap-12 border-b border-slate-200 dark:border-slate-800 pb-16 relative overflow-hidden glass rounded-[3rem] p-12">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400 font-black uppercase tracking-[0.4em] text-[10px] font-outfit">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Category Index</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white capitalize font-outfit leading-none tracking-tighter">
              {category === 'dsa' ? 'Algorithms' : category.replace('-', ' ')}
            </h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed font-medium">
              Explore {posts.length} {posts.length === 1 ? 'Note' : 'Notes'} meticulously organized for your growth and success. Every note is a step closer to mastery.
            </p>
        </div>
        <div className="w-full lg:w-auto scale-110 relative z-10">
            <CreateNoteButton initialCategory={category} />
        </div>
      </header>

      {posts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link 
              key={post.slug} 
              href={`/${category}/${post.slug}`}
              className="group p-8 bg-white/50 dark:bg-slate-900/30 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-white dark:hover:bg-slate-900 transition-all flex flex-col justify-between min-h-[250px] shadow-sm hover:shadow-2xl hover:-translate-y-2 glass"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                   <div className="w-12 h-12 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                     <Book className="w-6 h-6" />
                   </div>
                   <div className="flex items-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
                     <Clock className="w-3 h-3" />
                     <span>{post.frontmatter.lastUpdated || 'Recently'}</span>
                   </div>
                </div>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors font-outfit tracking-tighter leading-tight">
                  {post.frontmatter.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed font-medium">
                  {post.frontmatter.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto pt-8 items-center justify-between border-t border-slate-100 dark:border-slate-800/50">
                <div className="flex gap-2 flex-wrap">
                  {post.frontmatter.tags && post.frontmatter.tags.slice(0, 2).map((tag: string) => (
                    <span key={tag} className="text-[9px] bg-slate-50 dark:bg-slate-950 px-3 py-1 rounded-full text-slate-400 uppercase font-black tracking-widest border border-slate-200 dark:border-slate-800/50">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center group-hover:bg-blue-600 transition-all">
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-white transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-slate-50/50 dark:bg-slate-900/30 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800 glass">
           <Book className="w-20 h-20 text-slate-300 mx-auto mb-6 opacity-40" />
           <h3 className="text-2xl font-black font-outfit text-slate-500 mb-2">Library is Empty</h3>
           <p className="text-slate-400 font-medium">Be the first to share your wisdom in {category}.</p>
        </div>
      )}
    </div>
  );
}
