export const dynamic = 'force-dynamic';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/auth';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import RequestModel from '@/models/Request';
import ProgressTracker from '@/components/ProgressTracker';
import RatingButton from '@/components/RatingButton';
import RoadmapStepToggle from '@/components/RoadmapStepToggle';
import Header from '@/components/Header';
import MentorSearch from '@/components/MentorSearch';
import DoubtBox from '@/components/DoubtBox';
import Link from 'next/link';
import Doubt from '@/models/Doubt';
import { seedMentors } from '@/lib/seed';
import { User as UserIcon, BookOpen, Send, Clock, CheckCircle, XCircle, Award, Compass, Layers, MessageSquare } from 'lucide-react';

async function getData(userId: string) {
    if (!userId) throw new Error("Unauthorized or User ID missing");
    const sanitizedId = typeof (userId as any) === 'object' ? (userId as any).id || (userId as any).toString() : userId;
    await dbConnect();
    await seedMentors();

    const mentorsRaw = await User.find({ role: 'mentor', availability: true }).select('-password').lean();
    const mentors = JSON.parse(JSON.stringify(mentorsRaw));

    const myRequestsRaw = await RequestModel.find({ studentId: sanitizedId.toString() }).populate('mentorId', 'name email field skills').lean();
    const myRequests = JSON.parse(JSON.stringify(myRequestsRaw));

    const studentRaw = await User.findById(sanitizedId.toString()).select('progress completedSteps field').lean();
    const student = studentRaw ? JSON.parse(JSON.stringify(studentRaw)) : null;

    const myDoubtsRaw = await Doubt.find({ studentId: sanitizedId.toString() }).sort({ createdAt: -1 }).lean();
    const myDoubts = JSON.parse(JSON.stringify(myDoubtsRaw));

    return {
        mentors,
        myRequests,
        yourMentors: myRequests.filter((r: any) => r.status === 'accepted'),
        student,
        myDoubts
    };
}

export default async function StudentDashboard() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    const payload = await verifyToken(token as string);

    if (!payload || payload.role !== 'student') {
        redirect('/login');
    }

    const { mentors, myRequests, yourMentors, student, myDoubts } = await getData(
        payload.id as string
    );

    const allRoadmaps: Record<string, string[]> = {
        "Cybersecurity": ["Networking", "Linux Basics", "Network Security", "Ethical Hacking", "OWASP"],
        "Web Development": ["HTML", "CSS", "JavaScript", "React", "Next.js"],
        "UI/UX Design": ["Design Principles", "Wireframing", "Figma", "Prototyping", "UX Research"],
        "Law": ["Legal Fundamentals", "Case Study", "Research Skills", "Drafting"],
        "Commerce": ["Accounting Basics", "Business Studies", "Economics", "Finance Tools"]
    };

    const studentField = student?.field || "General Guidance";
    const activeRoadmap = allRoadmaps[studentField] || ["Start with fundamentals", "Learn core concepts", "Practice", "Build projects"];

    // Derived Progress Logic: (completedSteps / totalSteps) * 100
    const completedCount = student?.completedSteps?.length || 0;
    const totalCount = activeRoadmap.length;
    const currentProgress = Math.round((completedCount / totalCount) * 100);

    return (
        <div className="min-h-screen bg-slate-50">
            <Header userName={payload.name} role="student" />

            <main className="container mx-auto px-6 py-8">

                {/* Student Progress Tracker */}
                <ProgressTracker initialProgress={currentProgress} />

                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Left Column (8 units) */}
                    <div className="lg:col-span-8 space-y-12">

                        {/* Section: Your Mentors (Accepted only) */}
                        <section>
                            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                <Award className="w-5 h-5 text-indigo-600" />
                                Your Mentors
                            </h2>
                            {yourMentors.length === 0 ? (
                                <div className="bg-indigo-50/50 p-8 rounded-2xl border border-dashed border-indigo-200 text-center">
                                    <p className="text-slate-500 text-sm mb-4">Once a mentor accepts your request, they will appear here.</p>
                                    <Link href="#find-mentor" className="text-sm font-bold text-indigo-600 hover:underline">Browse available mentors &rarr;</Link>
                                </div>
                            ) : (
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {yourMentors.map((req: any) => (
                                        <div key={req._id.toString()} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-indigo-300 transition-colors">
                                            <div>
                                                <p className="font-bold text-slate-900 leading-tight">{req.mentorId?.name}</p>
                                                <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">{req.mentorId?.field}</p>
                                                <div className="mt-2 text-xs text-slate-400">
                                                    {req.mentorId?.email}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <span className="text-[9px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-full uppercase">Enrolled</span>
                                                <RatingButton mentorId={req.mentorId?._id?.toString()} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Section: Mentorship Requests (Status Tracking) */}
                        <section>
                            <h2 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-indigo-600" />
                                Request Status
                            </h2>
                            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                                {myRequests.length === 0 ? (
                                    <p className="p-6 text-center text-slate-400 text-sm italic">No requests sent yet.</p>
                                ) : (
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50 border-b border-slate-100">
                                            <tr>
                                                <th className="px-6 py-3 font-bold text-slate-500 uppercase tracking-tighter text-[10px]">Mentor</th>
                                                <th className="px-6 py-3 font-bold text-slate-500 uppercase tracking-tighter text-[10px]">Status</th>
                                                <th className="px-6 py-3 font-bold text-slate-500 uppercase tracking-tighter text-[10px]">Sent On</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {myRequests.map((req: any) => (
                                                <tr key={req._id.toString()} className="hover:bg-slate-50/50 transition">
                                                    <td className="px-6 py-4 font-medium text-slate-900">{req.mentorId?.name}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight ${req.status === 'accepted' ? 'bg-green-100 text-green-700' :
                                                            req.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                                                'bg-orange-100 text-orange-700'
                                                            }`}>
                                                            {req.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-slate-400 text-xs">{new Date(req.createdAt).toLocaleDateString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </section>

                        <MentorSearch initialMentors={mentors} />
                    </div>

                    {/* Right Column (4 units) */}
                    <div className="lg:col-span-4 space-y-8">
                        <DoubtBox initialDoubts={myDoubts} studentField={studentField} />

                        {/* Learning Path Suggestions */}
                        <section className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl">
                            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                                <Compass className="w-5 h-5 text-indigo-400" />
                                Your {studentField} Roadmap
                            </h2>
                            <div className="space-y-6">
                                <div className="relative pl-4 border-l-2 border-indigo-500/30">
                                    <ul className="space-y-4">
                                        {activeRoadmap.map((step, i) => (
                                            <li key={step}>
                                                <RoadmapStepToggle
                                                    step={step}
                                                    isCompleted={student?.completedSteps?.includes(step) || false}
                                                    index={i}
                                                    totalSteps={activeRoadmap.length}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <p className="mt-6 text-[10px] text-slate-500 italic">Progress updates based on step completion.</p>
                        </section>

                        {/* Quick Resources Teaser */}
                        <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <Layers className="w-5 h-5 text-indigo-500" />
                                Study Material
                            </h2>
                            <p className="text-xs text-slate-400 mb-6 leading-relaxed">Access curated guides and links shared by our expert mentor community.</p>
                            <Link href="/student/resources" className="block w-full text-center py-3 border-2 border-slate-100 rounded-2xl font-bold text-indigo-600 hover:bg-slate-50 transition-colors text-xs">
                                Open Resource Hub
                            </Link>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}
