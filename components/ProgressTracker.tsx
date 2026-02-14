'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

export default function ProgressTracker({ initialProgress }: { initialProgress: number }) {
    return (
        <section className="mb-12 bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Your Learning Journey</h2>
                    <p className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        {initialProgress}% Complete
                    </p>
                </div>
                <div className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-slate-100">
                    {initialProgress === 100 ? (
                        <><CheckCircle2 className="w-3 h-3 text-green-500" /> Goal Reached</>
                    ) : (
                        'Tracked via Roadmap'
                    )}
                </div>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div
                    className="bg-indigo-600 h-full transition-all duration-700 shadow-[0_0_8px_rgba(79,70,229,0.4)]"
                    style={{ width: `${initialProgress}%` }}
                ></div>
            </div>
        </section>
    );
}
