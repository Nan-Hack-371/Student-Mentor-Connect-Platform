
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Plus, ExternalLink, Loader2 } from 'lucide-react';

export default function MentorResources() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ title: '', link: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/resources', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setFormData({ title: '', link: '' });
                alert('Resource added!');
                router.refresh(); // Refresh server data if we were using server components, but here we might need to reload or fetch logic 
                // Actually, this is a Client Component. It cannot natively see server data unless passed as props or fetched.
                // For simplicity, we just clear form.
            }
            setLoading(false);
        } catch (err) {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="max-w-4xl mx-auto">
                <Link href="/mentor/dashboard" className="text-sm text-slate-500 hover:text-indigo-600 flex items-center gap-1 mb-6">
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Link>

                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">Share Resources</h1>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Add Resource Form */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <Plus className="w-5 h-5 text-indigo-600" /> Add New Material
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="Intro to React Hooks"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Link URL</label>
                                <input
                                    type="url"
                                    required
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="https://..."
                                    value={formData.link}
                                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-slate-900 text-white font-medium py-2 rounded-lg hover:bg-slate-800 transition flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Share Resource'}
                            </button>
                        </form>
                    </div>

                    {/* Info Card */}
                    <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 h-fit">
                        <h3 className="font-bold text-indigo-900 mb-2">Why Share Requests?</h3>
                        <p className="text-indigo-700 text-sm leading-relaxed">
                            Students crave curated learning materials. By sharing high-quality tutorials,
                            articles, or videos, you help guide their learning path effectively even when
                            you aren't directly mentoring them.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
