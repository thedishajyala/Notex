import { getPostsByCategory } from "@/lib/mdx";
import Link from "next/link";
import { ArrowRight, Book, Clock, Tag as TagIcon } from "lucide-react";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const posts = getPostsByCategory(category);

  return (
    <div className="py-10 max-w-5xl mx-auto px-4">
      <header className="mb-12">
        <div className="flex items-center gap-3 text-blue-500 font-bold uppercase tracking-widest text-sm mb-4 font-outfit">
          <Book className="w-5 h-5" />
          <span>Category</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white capitalize font-outfit mb-4">
          {category === 'dsa' ? 'Data Structures & Algorithms' : category.replace('-', ' ')}
        </h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
          {category === 'dsa' 
            ? 'Complete collection of DSA concepts and problem-solving techniques for interviews.' 
            : `Deep dive into ${category} core concepts and fundamental principles.`}
        </p>
      </header>

      {posts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link 
              key={post.slug} 
              href={`/${category}/${post.slug}`}
              className="group bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-all shadow-sm hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                   <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 text-blue-500 rounded-xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                     <Book className="w-5 h-5" />
                   </div>
                   <span className="text-xs text-slate-400 font-mono">{post.frontmatter.lastUpdated}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors font-outfit">
                  {post.frontmatter.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                  {post.frontmatter.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto pt-4 items-center justify-between">
                <div className="flex gap-1.5 flex-wrap">
                  {post.frontmatter.tags && post.frontmatter.tags.slice(0, 2).map((tag: string) => (
                    <span key={tag} className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 uppercase font-bold tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 translate-x-1 opacity-0 group-hover:opacity-100 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
           <Book className="w-12 h-12 text-slate-300 mx-auto mb-4" />
           <p className="text-slate-500">No notes found in this category yet.</p>
           <p className="text-sm text-slate-400 mt-2">Start adding MD files to content/{category} to see them here.</p>
        </div>
      )}
    </div>
  );
}
