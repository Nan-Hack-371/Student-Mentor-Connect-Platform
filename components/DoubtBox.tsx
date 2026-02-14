'use client';

import { useState, useEffect } from 'react';
import { MessageSquare, Send, Clock, CheckCircle, Loader2 } from 'lucide-react';

interface DoubtBoxProps {
    initialDoubts: any[];
    studentField: string;
}

export default function DoubtBox({ initialDoubts, studentField }: DoubtBoxProps) {
    const [doubts, setDoubts] = useState(initialDoubts);
    const [question, setQuestion] = useState('');
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question.trim()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/doubts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, field: studentField }),
            });

            if (res.ok) {
                const newDoubt = await res.json();
                setDoubts([newDoubt, ...doubts]);
                setQuestion('');
            }
        } catch (error) {
            console.error('Failed to post doubt:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-indigo-600" />
                    Ask a Doubt
                </h3>
                <p className="text-xs text-slate-400 mt-1">Get help with your {studentField} roadmap.</p>
            </div>

            <div className="p-6">
                <form onSubmit={handleSubmit} className="mb-8">
                    <textarea
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="What's your question or struggle?"
                        className="w-full text-sm border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 h-28 resize-none mb-3 transition"
                        required
                    />
                    <button
                        type="submit"
                        disabled={loading || !question.trim()}
                        className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4" /> Post Question</>}
                    </button>
                </form>

                <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Your Doubt History</h4>
                    {doubts.length === 0 ? (
                        <p className="text-center py-8 text-xs text-slate-400 italic bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                            No doubts posted yet.
                        </p>
                    ) : (
                        doubts.slice(0, 5).map((doubt: any) => (
                            <div key={doubt._id} className="p-4 rounded-xl border border-slate-100 hover:border-indigo-100 transition group bg-white shadow-sm">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[9px] text-slate-400 font-bold">
                                        {mounted ? new Date(doubt.createdAt).toLocaleDateString() : 'Loading...'}
                                    </span>
                                    {doubt.status === 'resolved' ? (
                                        <CheckCircle className="w-3 h-3 text-green-500" />
                                    ) : (
                                        <Clock className="w-3 h-3 text-orange-400" />
                                    )}
                                </div>
                                <p className="text-xs font-bold text-slate-900 mb-1 line-clamp-2 leading-tight">{doubt.question}</p>
                                {doubt.status === 'resolved' && (
                                    <p className="text-[10px] text-indigo-600 font-bold mt-2 flex items-center gap-1 group-hover:underline cursor-pointer">
                                        View Mentor Answer →
                                    </p>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
