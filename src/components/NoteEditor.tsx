'use client';

import { useState, useEffect, useCallback } from 'react';
import { Save, Edit2, X, Check, Loader2, Trash2, ChevronRight, BookOpen, AlertCircle, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface NoteEditorProps {
  slug: string;
  category: string;
  initialContent: string;
  initialFrontmatter: any;
}

export default function NoteEditor({ slug, category, initialContent, initialFrontmatter }: NoteEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(initialContent);
  const [frontmatter, setFrontmatter] = useState(initialFrontmatter);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [saveStatus, setSaveStatus] = useState<null | 'success' | 'error'>(null);
  
  const router = useRouter();

  const handleSave = useCallback(async () => {
    if (isSaving) return;
    setIsSaving(true);
    setSaveStatus(null);
    try {
      const response = await fetch('/api/notes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, category, content, frontmatter }),
      });

      if (!response.ok) throw new Error('Save failed');

      setSaveStatus('success');
      router.refresh();
      setTimeout(() => setSaveStatus(null), 2000);
    } catch (error) {
      console.error(error);
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  }, [slug, category, content, frontmatter, isSaving, router]);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch('/api/notes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, category }),
      });

      if (!response.ok) throw new Error('Delete failed');
      
      router.push(`/${category}`);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert('Failed to delete note');
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        if (isEditing) handleSave();
      }
      if (e.key === 'e' && !isEditing && e.target === document.body) {
          e.preventDefault();
          setIsEditing(true);
      }
      if (e.key === 'Escape' && isEditing) {
        setIsEditing(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEditing, handleSave]);

  return (
    <div className="relative">
      {/* Notion-style Breadcrumbs & Actions Header */}
      <div className="flex items-center justify-between py-2 mb-6 text-sm text-slate-500 font-medium">
        <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Notex</Link>
            <ChevronRight className="w-3 h-3 text-slate-300" />
            <Link href={`/${category}`} className="hover:text-slate-900 dark:hover:text-white transition-colors capitalize">{category}</Link>
            <ChevronRight className="w-3 h-3 text-slate-300" />
            <span className="text-slate-900 dark:text-white font-bold truncate max-w-[150px]">{frontmatter.title}</span>
        </div>

        <div className="flex items-center gap-1">
            {!isEditing ? (
                <button 
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors text-blue-500 font-bold"
                >
                    <Edit2 className="w-3.5 h-3.5" />
                    Edit
                </button>
            ) : (
                <>
                    <button 
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 text-white rounded-md transition-all hover:bg-blue-600 font-bold disabled:opacity-50"
                    >
                        {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        Save
                    </button>
                    <button 
                        onClick={() => setIsEditing(false)}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
                        title="Close Editor (Esc)"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </>
            )}
            
            <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-1" />
            
            <button 
                onClick={() => setShowDeleteConfirm(true)}
                className="p-1.5 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/20 rounded-md transition-colors"
                title="Delete Note"
            >
                <Trash2 className="w-4 h-4" />
            </button>
        </div>
      </div>

      {saveStatus === 'success' && (
        <div className="fixed top-20 right-10 z-50 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <Check className="w-4 h-4 text-green-500" />
            <span className="text-xs font-bold">Saved to disk</span>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-sm text-center">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black font-outfit mb-2">Delete Note?</h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                    This will permanently remove <span className="font-bold text-slate-800 dark:text-slate-200">{frontmatter.title}</span> from your disk. This action cannot be undone.
                </p>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setShowDeleteConfirm(false)}
                        className="flex-1 py-3 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl text-sm font-bold transition-all"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="flex-1 py-3 px-4 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
                    >
                        {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
                        Confirm
                    </button>
                </div>
            </div>
        </div>
      )}

      {isEditing && (
        <div className="fixed inset-0 z-[200] bg-white dark:bg-slate-950 overflow-y-auto animate-in fade-in slide-in-from-bottom-5 duration-500 pb-20 font-inter">
            {/* Background Decoration */}
            <div className="mesh-bg absolute inset-0 opacity-50" />
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-purple-400/5 rounded-full blur-[100px]" />

            <div className="max-w-6xl mx-auto px-8 py-12 relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 border-b border-slate-200/50 dark:border-slate-800/50 pb-10 glass rounded-[2.5rem] p-8">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/20 rotate-3 transition-transform group-hover:rotate-0">
                            <BookOpen className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-1">
                                <Sparkles className="w-3 h-3 animate-pulse" />
                                Editor Synthesis Mode
                            </div>
                            <h2 className="text-3xl font-black font-outfit tracking-tighter">Drafting Genius</h2>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={handleSave}
                            disabled={isSaving}
                            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-base font-black transition-all flex items-center gap-3 shadow-2xl shadow-blue-600/20 border-b-4 border-blue-800 active:border-b-0 active:translate-y-1"
                        >
                            {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                            Sync to Disk
                        </button>
                        <button 
                            onClick={() => setIsEditing(false)}
                            className="p-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl transition-all border border-slate-200 dark:border-slate-800 shadow-sm"
                        >
                            <X className="w-6 h-6 text-slate-500" />
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-[1fr_2.5fr] gap-12">
                     <div className="space-y-8">
                        <div className="bg-white/50 dark:bg-slate-900/40 p-10 rounded-[3rem] border border-slate-200/50 dark:border-slate-800/50 shadow-sm space-y-8 glass">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Universal Title</label>
                                <input 
                                    type="text" 
                                    value={frontmatter.title} 
                                    onChange={(e) => setFrontmatter({...frontmatter, title: e.target.value})}
                                    className="w-full bg-slate-50/50 dark:bg-slate-950/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 font-black text-xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-outfit"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Study Group</label>
                                <input 
                                    type="text" 
                                    value={frontmatter.subcategory || ''} 
                                    onChange={(e) => setFrontmatter({...frontmatter, subcategory: e.target.value})}
                                    className="w-full bg-slate-50/50 dark:bg-slate-950/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 font-bold text-lg outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Summary</label>
                                <textarea 
                                    rows={4}
                                    value={frontmatter.description || ''} 
                                    onChange={(e) => setFrontmatter({...frontmatter, description: e.target.value})}
                                    className="w-full bg-slate-50/50 dark:bg-slate-950/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 text-base leading-relaxed outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none font-medium"
                                />
                            </div>
                        </div>

                        <div className="p-8 bg-blue-500/5 border-2 border-dashed border-blue-500/20 rounded-[3rem] text-center glass">
                            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] leading-loose">
                                MD Architecture Support: <br/>
                                <span className="text-blue-500">## Technical H2</span> <br/>
                                <span className="text-purple-500">`Code Snippets`</span> <br/>
                                <span className="text-amber-500">**Deep Concepts**</span>
                            </p>
                        </div>
                     </div>

                     <div className="relative group">
                        <div className="absolute -top-4 left-10 px-6 py-2 bg-blue-600 border border-blue-700 rounded-full text-[10px] font-black uppercase tracking-[0.3em] z-20 shadow-xl shadow-blue-600/20 text-white">
                            Universal Markdown Stream
                        </div>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full min-h-[750px] p-12 md:p-16 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-[3.5rem] shadow-2xl shadow-slate-200 dark:shadow-none focus:ring-[12px] focus:ring-blue-500/5 focus:border-blue-500 outline-none font-mono text-lg leading-relaxed text-slate-800 dark:text-slate-200 transition-all resize-none glass"
                            spellCheck={false}
                        />
                     </div>
                </div>
            </div>
        </div>
      )}
      
      <style jsx global>{`
        ${isEditing ? 'body { overflow: hidden !important; }' : ''}
      `}</style>
    </div>
  );
}
