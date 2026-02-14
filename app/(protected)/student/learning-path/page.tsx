'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft, CheckCircle, Lock, Shield, Terminal, Globe,
    Stethoscope, Gavel, Cpu, Palette, GraduationCap, Microscope, Briefcase
} from 'lucide-react';

const ROADMAPS: Record<string, any> = {
    'Cybersecurity': {
        icon: Shield,
        desc: 'Master the art of defending digital systems.',
        steps: [
            { title: 'Web Fundamentals', desc: 'HTML, CSS, JS and HTTP basics.', icon: Globe, status: 'completed' },
            { title: 'Network Security', desc: 'TCP/IP, Firewalls, and VPNs.', icon: Shield, status: 'current' },
            { title: 'System Hardening', desc: 'Operating system security and patching.', icon: Lock, status: 'locked' },
            { title: 'Ethical Hacking', desc: 'Penetration testing and OWASP Top 10.', icon: Terminal, status: 'locked' },
        ]
    },
    'Medical': {
        icon: Stethoscope,
        desc: 'The journey from pre-med to specialized practice.',
        steps: [
            { title: 'Foundational Sciences', desc: 'Biology, Chemistry, and Physics basics.', icon: Microscope, status: 'completed' },
            { title: 'Anatomy & Physiology', desc: 'Understanding the human body systems.', icon: Stethoscope, status: 'current' },
            { title: 'Clinical Rotations', desc: 'Hands-on hospital experience.', icon: GraduationCap, status: 'locked' },
            { title: 'Specialization', desc: 'Residency in your chosen field.', icon: Lock, status: 'locked' },
        ]
    },
    'Engineering': {
        icon: Cpu,
        desc: 'Building the infrastructure of the future.',
        steps: [
            { title: 'Mathematics & Physics', desc: 'Calculus, Mechanics, and Electromagnetism.', icon: Microscope, status: 'completed' },
            { title: 'Core Principles', desc: 'Statics, Dynamics, and Thermodynamics.', icon: Cpu, status: 'current' },
            { title: 'Design & Prototyping', desc: 'CAD, Simulation, and Lab work.', icon: Terminal, status: 'locked' },
            { title: 'Professional Licensure', desc: 'FE and PE exams for your state.', icon: Lock, status: 'locked' },
        ]
    },
    'Law': {
        icon: Gavel,
        desc: 'Navigating justice and legal systems.',
        steps: [
            { title: 'Pre-Law Studies', desc: 'Political Science, Ethics, and Logic.', icon: GraduationCap, status: 'completed' },
            { title: 'Core Legal Theory', desc: 'Constitutional, Criminal, and Contract Law.', icon: Gavel, status: 'current' },
            { title: 'Bar Preparation', desc: 'Intensive study for state Bar Exams.', icon: Lock, status: 'locked' },
            { title: 'Legal Practice', desc: 'Internships and Junior Associate roles.', icon: Briefcase, status: 'locked' },
        ]
    },
    'Arts & Design': {
        icon: Palette,
        desc: 'Bringing creativity to life through form.',
        steps: [
            { title: 'Design Principles', desc: 'Color theory, Typography, and Composition.', icon: Palette, status: 'completed' },
            { title: 'Tools & Media', desc: 'Adobe Suite, Photography, or Traditional Media.', icon: Terminal, status: 'current' },
            { title: 'Portfolio Dev', desc: 'Building a body of professional work.', icon: Globe, status: 'locked' },
            { title: 'Agency/Freelance', desc: 'Starting your professional creative career.', icon: Lock, status: 'locked' },
        ]
    }
};

export default function LearningPath() {
    const [selectedRoadmap, setSelectedRoadmap] = useState('Cybersecurity');
    const currentRoadmap = ROADMAPS[selectedRoadmap];

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="max-w-4xl mx-auto">
                <Link href="/student/dashboard" className="text-sm text-slate-500 hover:text-indigo-600 flex items-center gap-1 mb-8">
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Link>

                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Field-Based Roadmaps</h1>
                    <p className="text-slate-600">Choose your academic path and see the journey ahead.</p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {Object.keys(ROADMAPS).map((key) => {
                        const Icon = ROADMAPS[key].icon;
                        return (
                            <button
                                key={key}
                                onClick={() => setSelectedRoadmap(key)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${selectedRoadmap === key
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                {key}
                            </button>
                        );
                    })}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-3">
                            <currentRoadmap.icon className="w-7 h-7 text-indigo-600" />
                            {selectedRoadmap} Roadmap
                        </h2>
                        <p className="text-slate-500">{currentRoadmap.desc}</p>
                    </div>

                    <div className="space-y-0 relative max-w-2xl mx-auto">
                        <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-slate-100 -z-10"></div>

                        {currentRoadmap.steps.map((step: any, idx: number) => (
                            <div key={idx} className="flex gap-6 items-start pb-12 last:pb-0 relative animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 border-white shadow-sm z-10 ${step.status === 'completed' ? 'bg-green-100 text-green-600' :
                                    step.status === 'current' ? 'bg-indigo-600 text-white shadow-indigo-200 shadow-xl' :
                                        'bg-slate-50 text-slate-300'
                                    }`}>
                                    {step.status === 'completed' ? <CheckCircle className="w-6 h-6" /> :
                                        step.status === 'current' ? <step.icon className="w-6 h-6" /> :
                                            <Lock className="w-5 h-5" />}
                                </div>

                                <div className={`flex-1 p-6 rounded-xl border transition ${step.status === 'current' ? 'bg-indigo-50/50 border-indigo-200' :
                                    'bg-white border-slate-100'
                                    }`}>
                                    <h3 className={`font-bold text-lg mb-1 ${step.status === 'current' ? 'text-indigo-700' : 'text-slate-900'}`}>{step.title}</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>

                                    {step.status === 'current' && (
                                        <div className="mt-4 inline-flex items-center text-[10px] font-black text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded uppercase tracking-widest">
                                            Active Priority
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
