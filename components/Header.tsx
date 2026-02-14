'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen } from 'lucide-react';

interface HeaderProps {
    userName: string;
    role: 'student' | 'mentor';
}

export default function Header({ userName, role }: HeaderProps) {
    const router = useRouter();
    const dashboardLink = role === 'student' ? '/student' : '/mentor';

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', {
                method: 'POST',
            });
            // Redirect to login after successful logout
            router.push('/login');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
            <div className="flex items-center gap-6">
                <Link href="/" className="flex items-center gap-2 font-black text-indigo-600 tracking-tighter text-xl hover:opacity-80 transition-opacity">
                    <BookOpen className="w-6 h-6" />
                    Knot
                </Link>
                <div className="h-6 w-px bg-slate-200 hidden md:block"></div>
                <Link
                    href="/"
                    className="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest hidden md:block"
                >
                    Home
                </Link>
                <Link
                    href={dashboardLink}
                    className="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest hidden md:block"
                >
                    Dashboard
                </Link>
            </div>
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-600 hidden sm:block">Hi, {userName}</span>
                <button
                    onClick={handleLogout}
                    type="button"
                    className="text-sm font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition border border-transparent hover:border-red-100"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}
