import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CONTENT_PATH = path.join(process.cwd(), 'content');

export async function PUT(request: NextRequest) {
  try {
    const { slug, category, content, frontmatter } = await request.json();

    if (!slug || !category || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const categoryPath = path.join(CONTENT_PATH, category);
    const filePath = path.join(categoryPath, `${slug}.md`);

    // Basic validation
    if (!fs.existsSync(filePath)) {
         return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    // Prepare YAML frontmatter if provided, otherwise reconstruct
    let fileContent = `---\ntitle: "${frontmatter.title}"\ndescription: "${frontmatter.description}"\ntags: ${JSON.stringify(frontmatter.tags)}\nsubcategory: "${frontmatter.subcategory || ''}"\nlastUpdated: "${new Date().toISOString().split('T')[0]}"\n---\n\n${content}`;

    fs.writeFileSync(filePath, fileContent, 'utf8');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving note:', error);
    return NextResponse.json({ error: 'Failed to save note' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
    try {
      const { title, category, subcategory } = await request.json();
  
      if (!title || !category) {
        return NextResponse.json({ error: 'Title and category are required' }, { status: 400 });
      }
  
      const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]/g, '');
      const categoryPath = path.join(CONTENT_PATH, category);
      
      if (!fs.existsSync(categoryPath)) {
          fs.mkdirSync(categoryPath, { recursive: true });
      }

      const filePath = path.join(categoryPath, `${slug}.md`);
      
      if (fs.existsSync(filePath)) {
          return NextResponse.json({ error: 'Note with this title already exists' }, { status: 400 });
      }
  
      const fileContent = `---\ntitle: "${title}"\ndescription: "New note about ${title}"\ntags: ["${category}"]\nsubcategory: "${subcategory || ''}"\nlastUpdated: "${new Date().toISOString().split('T')[0]}"\n---\n\n# ${title}\n\nStart writing your node here...`;
  
      fs.writeFileSync(filePath, fileContent, 'utf8');
  
      return NextResponse.json({ success: true, slug, category });
    } catch (error) {
      console.error('Error creating note:', error);
      return NextResponse.json({ error: 'Failed to create note' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
      const { slug, category } = await request.json();
  
      if (!slug || !category) {
        return NextResponse.json({ error: 'Missing slug or category' }, { status: 400 });
      }
  
      const filePath = path.join(CONTENT_PATH, category, `${slug}.md`);
  
      if (!fs.existsSync(filePath)) {
        return NextResponse.json({ error: 'Note not found' }, { status: 404 });
      }
  
      fs.unlinkSync(filePath);
  
      return NextResponse.json({ success: true });
    } catch (error) {
      console.error('Error deleting note:', error);
      return NextResponse.json({ error: 'Failed to delete note' }, { status: 500 });
    }
}
