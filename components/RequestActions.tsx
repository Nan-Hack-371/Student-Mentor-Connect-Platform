'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface RequestActionsProps {
    requestId: string;
}

export default function RequestActions({ requestId }: RequestActionsProps) {
    const [loading, setLoading] = useState<'accepted' | 'rejected' | null>(null);
    const router = useRouter();

    const handleUpdate = async (status: 'accepted' | 'rejected') => {
        setLoading(status);
        try {
            const res = await fetch('/api/requests/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ requestId, status }),
            });

            if (res.ok) {
                router.refresh();
            } else {
                console.error('Failed to update request');
            }
        } catch (error) {
            console.error('Request update error:', error);
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="flex gap-2">
            <button
                onClick={() => handleUpdate('accepted')}
                disabled={loading !== null}
                className="flex-1 bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-1 shadow-sm disabled:opacity-50"
            >
                {loading === 'accepted' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                    <><CheckCircle className="w-4 h-4" /> Accept</>
                )}
            </button>
            <button
                onClick={() => handleUpdate('rejected')}
                disabled={loading !== null}
                className="flex-1 border border-slate-200 text-slate-500 py-2.5 rounded-lg text-sm font-bold hover:bg-slate-50 transition flex items-center justify-center gap-1 disabled:opacity-50"
            >
                {loading === 'rejected' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                    <><XCircle className="w-4 h-4" /> Reject</>
                )}
            </button>
        </div>
    );
}
