'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { MessageSquare, Send, CheckCircle, Clock, Loader2 } from 'lucide-react';

export default function DiscussionBoard() {
    const router = useRouter();
    const [doubts, setDoubts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [posting, setPosting] = useState(false);
    const [question, setQuestion] = useState('');
    const [field, setField] = useState('Computer Science');
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        fetchDoubts();
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const res = await fetch('/api/user/profile');
            if (res.ok) {
                const data = await res.json();
                setUser(data);
            }
        } catch (err) { }
    };

    const fetchDoubts = async () => {
        try {
            const res = await fetch('/api/doubts');
            const data = await res.json();
            setDoubts(data);
        } catch (err) {
            console.error('Failed to fetch doubts');
        } finally {
            setLoading(false);
        }
    };

    const handlePost = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question) return;

        setPosting(true);
        try {
            const res = await fetch('/api/doubts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, field }),
            });

            if (res.ok) {
                setQuestion('');
                fetchDoubts();
            }
        } catch (err) {
            console.error('Failed to post doubt');
        } finally {
            setPosting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {user && <Header userName={user.name} role={user.role} />}
            <div className="p-6 max-w-4xl mx-auto">


                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <MessageSquare className="w-6 h-6 text-indigo-600" />
                        Discussion Board
                    </h1>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Post Question Form (Only for Students) */}
                    {user?.role === 'student' && (
                        <div className="md:col-span-1">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                <h2 className="font-bold text-slate-800 mb-4">Post a Doubt</h2>
                                <form onSubmit={handlePost} className="space-y-4">
                                    {/* ... existing fields ... */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Topic / Field</label>
                                        <select
                                            className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                                            value={field}
                                            onChange={(e) => setField(e.target.value)}
                                        >
                                            {["Computer Science", "Law", "Arts", "Commerce", "Science", "General Guidance"].map(f => (
                                                <option key={f} value={f}>{f}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your Question</label>
                                        <textarea
                                            className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 h-24 resize-none"
                                            placeholder="What are you struggling with?"
                                            value={question}
                                            onChange={(e) => setQuestion(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button
                                        disabled={posting}
                                        className="w-full bg-slate-900 text-white font-medium py-2 rounded-lg hover:bg-slate-800 transition flex items-center justify-center gap-2"
                                    >
                                        {posting ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4" /> Post Question</>}
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Doubts List (Scoped results if mentor) */}
                    <div className={user?.role === 'student' ? "md:col-span-2 space-y-4" : "md:col-span-3 space-y-4"}>
                        {loading ? (
                            <div className="text-center py-12 text-slate-400">Loading discussion...</div>
                        ) : doubts.length === 0 ? (
                            <div className="bg-white p-12 rounded-xl border border-dashed border-slate-200 text-center text-slate-400">
                                No questions posted yet. Be the first!
                            </div>
                        ) : (
                            doubts.map((doubt) => (
                                <div key={doubt._id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-black bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded uppercase">{doubt.field}</span>
                                            <span className="text-xs text-slate-400">Posted by {doubt.studentId?.name}</span>
                                        </div>
                                        {doubt.status === 'resolved' ? (
                                            <span className="flex items-center gap-1 text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full">
                                                <CheckCircle className="w-3 h-3" /> Resolved
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-xs text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded-full">
                                                <Clock className="w-3 h-3" /> Pending
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-slate-900 mb-4">{doubt.question}</h3>

                                    {doubt.answer && (
                                        <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-indigo-500">
                                            <div className="text-xs font-bold text-indigo-600 mb-1 flex items-center gap-1">
                                                Mentor Answer • {doubt.mentorId?.name}
                                            </div>
                                            <p className="text-sm text-slate-700 leading-relaxed">{doubt.answer}</p>
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
