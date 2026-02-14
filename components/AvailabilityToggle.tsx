'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AvailabilityToggle({ initialValue }: { initialValue: boolean }) {
    const [availability, setAvailability] = useState(initialValue);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleToggle = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/user/profile', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ availability: !availability }),
            });

            if (res.ok) {
                setAvailability(!availability);
                router.refresh();
            }
        } catch (err) {
            console.error('Failed to toggle availability');
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleToggle}
            disabled={loading}
            className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-200 transition group"
        >
            <span className="text-sm font-medium text-slate-600 group-hover:text-indigo-600 transition">Availability</span>
            <div className={`w-10 h-5 rounded-full relative transition-all duration-300 ${availability ? 'bg-green-500' : 'bg-slate-300'}`}>
                {loading ? (
                    <div className="absolute top-0.5 left-1/2 -translate-x-1/2">
                        <Loader2 className="w-4 h-4 text-white animate-spin" />
                    </div>
                ) : (
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${availability ? 'right-0.5' : 'left-0.5'}`} />
                )}
            </div>
        </button>
    );
}
