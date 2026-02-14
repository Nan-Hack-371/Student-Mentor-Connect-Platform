'use client';

import { useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface RoadmapStepToggleProps {
    step: string;
    isCompleted: boolean;
    index: number;
    totalSteps: number;
}

export default function RoadmapStepToggle({ step, isCompleted, index, totalSteps }: RoadmapStepToggleProps) {
    const [loading, setLoading] = useState(false);
    const [completed, setCompleted] = useState(isCompleted);
    const router = useRouter();

    const handleToggle = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/user/profile', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    step,
                    totalSteps
                }),
            });

            if (res.ok) {
                setCompleted(!completed);
                router.refresh();
            }
        } catch (err) {
            console.error('Failed to toggle step');
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleToggle}
            disabled={loading}
            className="flex items-center gap-3 text-sm group text-left w-full hover:bg-slate-800/50 p-1.5 rounded-lg transition-colors"
        >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors ${completed ? "bg-green-500 text-white" : "bg-slate-800 text-slate-400 group-hover:border-indigo-500 border border-transparent"
                }`}>
                {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : (completed ? "✓" : index + 1)}
            </span>
            <span className={`transition-colors ${completed ? "text-indigo-200" : "text-slate-400 font-medium group-hover:text-slate-300"}`}>
                {step}
            </span>
            {completed && <CheckCircle2 className="w-3 h-3 text-green-500 ml-auto opacity-0 group-hover:opacity-100" />}
        </button>
    );
}
