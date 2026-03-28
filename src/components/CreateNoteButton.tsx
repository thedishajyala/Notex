'use client';

import { useState, useRef, useEffect } from 'react';
import { Plus, X, Loader2, Book, CheckCircle, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CreateNoteButtonProps {
  initialCategory?: string;
}

export default function CreateNoteButton({ initialCategory = 'dsa' }: CreateNoteButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [subcategory, setSubcategory] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Reset category if initialCategory changes (e.g. user navigates)
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleCreate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!title || isLoading) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, category, subcategory }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create note');
      }
      
      const data = await response.json();
      setIsSuccess(true);
      
      setTimeout(() => {
        setIsOpen(false);
        setIsSuccess(false);
        setTitle('');
        setSubcategory('');
        router.push(`/${data.category}/${data.slug}`);
        router.refresh();
      }, 1000);

    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="group w-full flex items-center justify-center gap-3 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-base font-black transition-all shadow-xl shadow-blue-600/20 transform hover:-translate-y-1 active:scale-95 border-b-4 border-blue-800 hover:border-blue-900"
      >
        <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        New Knowledge
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg p-10 rounded-[3rem] shadow-2xl border border-slate-200/50 dark:border-slate-800/50 animate-in zoom-in-95 slide-in-from-bottom-5 duration-300 glass relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />
            
            {isSuccess ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 bg-green-500 rounded-[2rem] text-white flex items-center justify-center animate-bounce shadow-xl shadow-green-500/20">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-black font-outfit">Synthesized!</h3>
                  <p className="text-slate-500 font-medium tracking-tight">Your new note is ready for wisdom.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      Knowledge Creation
                    </div>
                    <h3 className="text-4xl font-black font-outfit text-slate-900 dark:text-white tracking-tighter">New Note</h3>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="p-3 bg-slate-100 dark:bg-slate-950 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-2xl transition-all border border-slate-200 dark:border-slate-800">
                    <X className="w-6 h-6 text-slate-500" />
                  </button>
                </div>

                <form onSubmit={handleCreate} className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Universal Title</label>
                    <input 
                      ref={inputRef}
                      type="text" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                      placeholder="e.g. Master-Slave Architecture"
                      className="w-full px-6 py-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-400 font-bold text-lg glass"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Domain</label>
                      <select 
                        value={category} 
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-5 py-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-slate-900 dark:text-white font-bold glass appearance-none cursor-pointer"
                      >
                        <option value="dsa">DSA</option>
                        <option value="core">Core Subjects</option>
                        <option value="interview">Interview Prep</option>
                        <option value="revision">Quick Revision</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Subgroup</label>
                      <input 
                        type="text" 
                        value={subcategory} 
                        onChange={(e) => setSubcategory(e.target.value)}
                        placeholder="e.g. System Design"
                        className="w-full px-5 py-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-slate-900 dark:text-white font-bold glass"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isLoading || !title}
                    className="w-full py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-[2rem] font-black text-xl transition-all shadow-2xl shadow-blue-600/20 disabled:opacity-50 flex items-center justify-center gap-4 mt-4 border-b-8 border-blue-800 active:border-b-0 active:translate-y-2 active:shadow-inner"
                  >
                    {isLoading ? <Loader2 className="w-7 h-7 animate-spin" /> : <Book className="w-7 h-7" />}
                    Initialize Synthesis
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
