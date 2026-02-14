
import Link from 'next/link';
import { ArrowRight, Shield, BookOpen, User } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 bg-white shadow-sm flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-2xl font-black text-indigo-600 flex items-center gap-2 tracking-tighter">
          <BookOpen className="w-8 h-8" />
          Knot
        </h1>
        <div className="flex gap-4">
          <Link href="/login" className="text-sm font-bold text-slate-600 hover:text-indigo-600 px-4 py-2">
            Login
          </Link>
          <Link href="/register" className="px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 container mx-auto px-6 py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-indigo-100">
          <Shield className="w-3 h-3" />
          Knot — Connecting learners with the right mentors.
        </div>

        <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
          Untie your Potential. <br />
          <span className="text-indigo-600">Connect with Experts.</span>
        </h2>

        <p className="text-xl text-slate-500 mb-12 max-w-2xl font-medium leading-relaxed">
          Build skills, clear doubts, grow together. Knot is the professional bridge between ambitious students and industry experts.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center">
          <Link href="/register?role=student" className="flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-slate-100 rounded-2xl text-slate-700 hover:border-indigo-600 hover:text-indigo-600 transition font-bold shadow-sm">
            <User className="w-5 h-5" />
            Join as Student
          </Link>
          <Link href="/register?role=mentor" className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition font-bold shadow-xl shadow-slate-200">
            Join as Mentor <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 w-full max-w-5xl text-left">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Secure Foundation</h3>
            <p className="text-sm text-slate-500">
              Industry-standard security: password hashing, JWT authentication, and strict input validation.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4">
              <User className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Field-Agnostic Discovery</h3>
            <p className="text-sm text-slate-500">
              Find mentors in any academic or professional field, from Computer Science to Law to Commerce.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Guided Learning Paths</h3>
            <p className="text-sm text-slate-500">
              Access curated roadmaps designed to help you navigate your specific career journey.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-slate-100 items-center justify-center flex text-slate-400 text-[11px] font-bold uppercase tracking-widest">
        <p>© 2026 Knot — Connecting ambitious learners with expert mentors.</p>
      </footer>
    </div>
  );
}
