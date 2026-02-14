
'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, Mail, User, BookOpen, AlertCircle, Loader2, Briefcase, Compass, Target } from 'lucide-react';

const ACADEMIC_FIELDS = [
    'Computer Science',
    'Law',
    'Arts',
    'Commerce',
    'Science',
    'General Guidance'
];

function RegisterForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const defaultRole = searchParams.get('role') === 'mentor' ? 'mentor' : 'student';

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: defaultRole,
        field: '',
        interests: '', // comma separated for UI
        careerGoals: '',
        skills: '' // comma separated for UI
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Prepare data
        const payload: any = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            role: formData.role,
            field: formData.field
        };

        // Add student-specific fields
        if (formData.role === 'student') {
            payload.interests = formData.interests.split(',').map(s => s.trim()).filter(Boolean);
            payload.careerGoals = formData.careerGoals;
        }

        // Add mentor-specific fields
        if (formData.role === 'mentor') {
            payload.skills = formData.skills.split(',').map(s => s.trim()).filter(Boolean);
        }

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Registration failed');
                setLoading(false);
                return;
            }

            // Success
            router.push('/login?registered=true');
        } catch (err) {
            setError('Something went wrong. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-slate-100">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
                <p className="text-slate-500 text-sm mt-2">Join as a {formData.role === 'mentor' ? 'Mentor' : 'Student'}</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2 mb-6">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Role Toggle */}
                <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: 'student' })}
                        className={`flex-1 py-1.5 text-sm font-medium rounded-md transition ${formData.role === 'student' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Student
                    </button>
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: 'mentor' })}
                        className={`flex-1 py-1.5 text-sm font-medium rounded-md transition ${formData.role === 'mentor' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Mentor
                    </button>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            required
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                        <input
                            type="email"
                            required
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                        <input
                            type="password"
                            required
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            placeholder="Min 6 characters"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Field of Study / Profession</label>
                    <div className="relative">
                        <Briefcase className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                        <select
                            required
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-white"
                            value={formData.field}
                            onChange={(e) => setFormData({ ...formData, field: e.target.value })}
                        >
                            <option value="">Select your field</option>
                            {ACADEMIC_FIELDS.map(f => (
                                <option key={f} value={f}>{f}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {formData.role === 'student' && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Interests (comma separated)</label>
                            <div className="relative">
                                <Compass className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                                <input
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                                    placeholder="e.g. AI, Music, Research"
                                    value={formData.interests}
                                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Career Goals</label>
                            <div className="relative">
                                <Target className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                                <textarea
                                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                                    placeholder="What are your professional aspirations?"
                                    rows={2}
                                    value={formData.careerGoals}
                                    onChange={(e) => setFormData({ ...formData, careerGoals: e.target.value })}
                                />
                            </div>
                        </div>
                    </>
                )}

                {formData.role === 'mentor' && (
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Expertise / Skills (comma separated)</label>
                        <div className="relative">
                            <BookOpen className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                                placeholder="React, Cybersecurity, Python"
                                value={formData.skills}
                                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                            />
                        </div>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition shadow-md flex items-center justify-center gap-2 mt-2"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-500">
                Already have an account?{' '}
                <Link href="/login" className="text-indigo-600 hover:underline font-medium">
                    Sign in
                </Link>
            </div>
        </div>
    );
}

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <Suspense fallback={<div className="text-center">Loading...</div>}>
                <RegisterForm />
            </Suspense>
        </div>
    );
}
