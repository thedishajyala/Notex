import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_PATH = path.join(process.cwd(), 'content');

export interface Frontmatter {
  title: string;
  description: string;
  tags: string[];
  lastUpdated: string;
  subcategory?: string | null;
}

export interface Post {
  slug: string;
  category: string;
  frontmatter: Frontmatter;
  content?: string;
}

export function getPostBySlug(slug: string, category: string): Post {
  const fullPath = path.join(CONTENT_PATH, category, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug,
    category,
    frontmatter: data as Frontmatter,
    content,
  };
}

export function getAllPosts(): Post[] {
  const categories = fs.readdirSync(CONTENT_PATH);
  const allPosts: Post[] = [];

  categories.forEach((category) => {
    const categoryPath = path.join(CONTENT_PATH, category);
    
    // Skip if not a directory
    if (!fs.lstatSync(categoryPath).isDirectory()) return;

    const files = fs.readdirSync(categoryPath);

    files.forEach((file) => {
      if (file.endsWith('.md')) {
        const fileContents = fs.readFileSync(path.join(categoryPath, file), 'utf8');
        const { data } = matter(fileContents);
        allPosts.push({
          slug: file.replace('.md', ''),
          category,
          frontmatter: data as Frontmatter,
        });
      }
    });
  });

  return allPosts;
}

export function getPostsByCategory(category: string): Post[] {
  const categoryPath = path.join(CONTENT_PATH, category);
  
  if (!fs.existsSync(categoryPath) || !fs.lstatSync(categoryPath).isDirectory()) {
    return [];
  }

  const files = fs.readdirSync(categoryPath);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const fileContents = fs.readFileSync(path.join(categoryPath, file), 'utf8');
      const { data } = matter(fileContents);
      return {
        slug: file.replace('.md', ''),
        category,
        frontmatter: data as Frontmatter,
      };
    });
}
