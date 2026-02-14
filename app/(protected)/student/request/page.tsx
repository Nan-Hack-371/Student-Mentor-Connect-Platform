
'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Send, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

function RequestForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const mentorId = searchParams.get('mentorId');
    const mentorName = searchParams.get('name');

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mentorId, message }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Failed to send request');
                setLoading(false);
                return;
            }

            // Success
            router.refresh();
            router.push('/student?success=true');
        } catch (err) {
            setError('Connection failed');
            setLoading(false);
        }
    };

    if (!mentorId) {
        return <div className="p-8 text-center text-red-500">Invalid Mentor ID</div>;
    }

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg border border-slate-100">
            <div className="mb-6">
                <Link href="/student" className="text-sm font-bold text-slate-400 hover:text-indigo-600 flex items-center gap-1 mb-4 group transition-colors">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
                </Link>
                <h1 className="text-2xl font-bold text-slate-900">Request Mentorship</h1>
                <p className="text-slate-600 mt-1">
                    Send a message to <span className="font-semibold text-indigo-600">{mentorName}</span>
                </p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2 mb-6">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Why do you want mentorship?
                    </label>
                    <textarea
                        required
                        rows={4}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition resize-none"
                        placeholder="Introduce yourself and explain your goals..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition shadow-md flex items-center justify-center gap-2"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                        <>
                            <Send className="w-4 h-4" /> Send Request
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}

export default function RequestPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <Suspense fallback={<div className="text-center">Loading...</div>}>
                <RequestForm />
            </Suspense>
        </div>
    );
}
