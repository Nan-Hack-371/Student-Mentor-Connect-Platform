'use client';

import { useState, useMemo } from 'react';
import { User as UserIcon, XCircle, ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

interface MentorSearchProps {
    initialMentors: any[];
}

export default function MentorSearch({ initialMentors }: MentorSearchProps) {
    const [skillSearch, setSkillSearch] = useState('');
    const [selectedField, setSelectedField] = useState('');

    const filteredMentors = useMemo(() => {
        return initialMentors.filter(mentor => {
            const matchesSkill = !skillSearch || mentor.skills.some((s: string) =>
                s.toLowerCase().includes(skillSearch.toLowerCase())
            );
            const matchesField = !selectedField || mentor.field === selectedField;
            return matchesSkill && matchesField;
        });
    }, [initialMentors, skillSearch, selectedField]);

    const handleClear = () => {
        setSkillSearch('');
        setSelectedField('');
    };

    return (
        <section id="find-mentor" className="scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-1">
                        <UserIcon className="w-5 h-5 text-indigo-600" />
                        Expert Mentors
                    </h2>
                    <p className="text-sm text-slate-500 font-medium">Find guidance in your domain or specific skills.</p>
                </div>

                <div className="flex items-stretch gap-2">
                    {/* Prevent default form submission on Enter */}
                    <div className="flex flex-1 gap-2">
                        <input
                            type="text"
                            placeholder="Search skills..."
                            value={skillSearch}
                            onChange={(e) => setSkillSearch(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') e.preventDefault();
                            }}
                            className="text-xs border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none w-full sm:w-48 bg-white"
                        />
                        <select
                            value={selectedField}
                            onChange={(e) => setSelectedField(e.target.value)}
                            className="text-xs border border-slate-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-bold text-slate-600"
                        >
                            <option value="">All Fields</option>
                            {["Computer Science", "Law", "Arts", "Commerce", "Science", "General Guidance"].map((f: string) => (
                                <option key={f} value={f}>{f}</option>
                            ))}
                        </select>
                    </div>
                    {(selectedField || skillSearch) && (
                        <button
                            onClick={handleClear}
                            className="p-2 border border-slate-200 rounded-xl text-slate-400 hover:text-red-500 hover:bg-slate-50 transition"
                        >
                            <XCircle className="w-5 h-5" />
                        </button>
                    )}
                </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
                {filteredMentors.length === 0 ? (
                    <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-dashed border-slate-200 text-slate-400 text-sm">
                        No mentors available for this field.
                    </div>
                ) : filteredMentors.map((mentor: any) => (
                    <div key={mentor._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl rotate-3 group-hover:rotate-0 transition-transform">
                                {mentor.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-bold text-slate-900 text-lg">{mentor.name}</h3>
                                    <div className="flex gap-1">
                                        {mentor.badges?.map((badge: string) => (
                                            <span key={badge} className="text-[10px] text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded-full font-black uppercase">
                                                Badge
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{mentor.field}</p>
                            </div>
                        </div>

                        <div className="mb-6">
                            <div className="flex flex-wrap gap-1.5">
                                {mentor.skills.map((skill: string) => (
                                    <span key={skill} className="px-2 py-0.5 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-lg border border-slate-100">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <Link
                            href={`/student/request?mentorId=${mentor._id}&name=${encodeURIComponent(mentor.name)}`}
                            className="w-full bg-slate-50 text-slate-900 group-hover:bg-indigo-600 group-hover:text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
                        >
                            Connect Now <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
}
