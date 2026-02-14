'use client';

import { useState } from 'react';
import { Star, Loader2, Check } from 'lucide-react';

export default function RatingButton({ mentorId }: { mentorId: string }) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleRate = async (val: number) => {
        setLoading(true);
        try {
            const res = await fetch('/api/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mentorId, rating: val }),
            });

            if (res.ok) {
                setRating(val);
                setSubmitted(true);
            }
        } catch (err) {
            console.error('Failed to submit rating');
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                <Check className="w-3 h-3" /> Rated {rating}/5
            </div>
        );
    }

    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    disabled={loading}
                    onClick={() => handleRate(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    className="p-0.5 transition"
                >
                    <Star
                        className={`w-4 h-4 transition ${star <= (hover || rating)
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-200'
                            }`}
                    />
                </button>
            ))}
            {loading && <Loader2 className="w-3 h-3 text-slate-400 animate-spin ml-1" />}
        </div>
    );
}
