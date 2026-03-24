import { getPostBySlug, getAllPosts } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { Calendar, Tag, Clock } from "lucide-react";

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
      <article className="py-10 animate-in fade-in duration-500">
        <header className="mb-10 space-y-4 text-center md:text-left">
          <div className="flex items-center gap-2 text-sm font-medium text-blue-500 dark:text-blue-400 uppercase tracking-widest mb-2 font-outfit">
            <span className="bg-blue-100 dark:bg-blue-900/40 px-3 py-1 rounded-full uppercase text-[10px] font-bold">
              {category}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight font-outfit">
            {post.frontmatter.title}
          </h1>
          
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            {post.frontmatter.description}
          </p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4 border-b border-slate-100 dark:border-slate-800 pb-8 text-sm text-slate-500">
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-full">
              <Calendar className="w-4 h-4" />
              <span>{post.frontmatter.lastUpdated}</span>
            </div>
            {post.frontmatter.tags && post.frontmatter.tags.map((tag: string) => (
              <div key={tag} className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                <Tag className="w-3.5 h-3.5 text-blue-500" />
                <span>{tag}</span>
              </div>
            ))}
          </div>
        </header>

        <div className="prose prose-slate dark:prose-invert prose-blue mx-auto mt-10 prose-headings:font-outfit prose-pre:p-0 prose-pre:bg-transparent prose-pre:overflow-visible">
          {post.content ? (
            <MDXRemote source={post.content} />
          ) : (
            <p className="text-slate-500 italic">This note is currently empty.</p>
          )}
        </div>
        
        <footer className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800 text-center">
            <p className="text-slate-500 text-sm">
              Keep learning and building! 🧠🚀
            </p>
        </footer>
      </article>
    );
  } catch (error) {
    return notFound();
  }
}
