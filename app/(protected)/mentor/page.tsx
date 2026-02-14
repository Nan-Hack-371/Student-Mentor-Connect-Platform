export const dynamic = 'force-dynamic';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/auth';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import Doubt from '@/models/Doubt';
import RequestModel from '@/models/Request';
import AvailabilityToggle from '@/components/AvailabilityToggle';
import RequestActions from '@/components/RequestActions';
import Header from '@/components/Header';
import Link from 'next/link';
import { BookOpen, AlertCircle, CheckCircle, XCircle, User as UserIcon, MessageSquare, Star, Settings } from 'lucide-react';

async function getData(mentorId: string) {
    if (!mentorId) throw new Error("Unauthorized or User ID missing");
    const sanitizedId = typeof (mentorId as any) === 'object' ? (mentorId as any).id || (mentorId as any).toString() : mentorId;

    await dbConnect();
    const mentor = await User.findById(sanitizedId.toString()).select('name availability field badges');

    // 1. Fetch all requests
    const allRequests = await RequestModel.find({ mentorId: sanitizedId.toString() }).populate('studentId', 'name email');

    // 2. Filter for accepted students to scope doubts
    const acceptedRequests = allRequests.filter(r => r.status === 'accepted');
    const acceptedStudentIds = acceptedRequests.map(r => r.studentId?._id);

    // 3. Fetch doubts ONLY from accepted students (scoped)
    const scopedDoubts = await Doubt.find({
        studentId: { $in: acceptedStudentIds },
        status: 'open'
    }).populate('studentId', 'name');

    return {
        mentor,
        requests: allRequests.filter(r => r.status === 'pending'),
        assignedStudents: acceptedRequests,
        doubts: scopedDoubts
    };
}

export default async function MentorDashboard() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    const payload = await verifyToken(token as string);

    if (!payload || payload.role !== 'mentor') {
        redirect('/login');
    }

    const { mentor, requests, assignedStudents, doubts } = await getData(payload.id as string);

    return (
        <div className="min-h-screen bg-slate-50">
            <Header userName={payload.name} role="mentor" />

            <main className="container mx-auto px-6 py-8">
                {/* Mentor Profile Summary */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                            {payload.name?.charAt(0)}
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h2 className="text-xl font-bold text-slate-900">{payload.name}</h2>
                                <div className="flex gap-1">
                                    {mentor?.badges?.map((badge: string) => (
                                        <span key={badge} className="text-[10px] bg-amber-100 text-amber-700 font-bold px-2 py-0.5 rounded flex items-center gap-0.5" title={badge}>
                                            <Star className="w-2 h-2 fill-current" /> {badge}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <p className="text-slate-500 text-sm">Expert in <span className="text-indigo-600 font-semibold">{mentor?.field}</span></p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 text-center">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Assigned</p>
                            <p className="text-xl font-bold text-slate-900">{assignedStudents.length}</p>
                        </div>
                        <div className="bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 text-center">
                            <p className="text-xs text-indigo-400 font-bold uppercase tracking-tight">Open Doubts</p>
                            <p className="text-xl font-bold text-indigo-600 font-mono">{doubts.length}</p>
                        </div>
                        <AvailabilityToggle initialValue={mentor?.availability ?? true} />
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left & Middle Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Assigned Students */}
                        <section>
                            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <UserIcon className="w-5 h-5 text-indigo-600" />
                                My Students
                            </h3>
                            {assignedStudents.length === 0 ? (
                                <div className="bg-white p-8 rounded-xl border border-dashed border-slate-200 text-center text-slate-400">
                                    No students assigned yet. Accepted requests will appear here.
                                </div>
                            ) : (
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {assignedStudents.map((req: any) => (
                                        <div key={req._id.toString()} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                                            <div>
                                                <p className="font-bold text-slate-900">{req.studentId?.name || 'Unknown'}</p>
                                                <p className="text-xs text-slate-500">{req.studentId?.email}</p>
                                            </div>
                                            <div className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase">Mentoring</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Incoming Requests */}
                        <section>
                            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                                <AlertCircle className="w-5 h-5 text-indigo-600" />
                                Pending Requests
                            </h3>
                            {requests.length === 0 ? (
                                <div className="bg-slate-100 p-12 rounded-2xl text-center text-slate-500 italic border border-dashed border-slate-200">
                                    No pending student requests.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {requests.map((req: any) => (
                                        <div key={req._id.toString()} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm border-l-4 border-l-indigo-600">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="font-bold text-slate-900">{req.studentId?.name || 'Unknown Student'}</h3>
                                                    <p className="text-xs text-slate-500">{req.studentId?.email}</p>
                                                </div>
                                                <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">New Request</span>
                                            </div>
                                            <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-600 mb-6 border border-slate-100">
                                                "{req.message}"
                                            </div>
                                            <RequestActions requestId={req._id.toString()} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>

                    {/* Right Column: Scoped Doubts Sidebar */}
                    <div className="space-y-8">
                        <section>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                    <MessageSquare className="w-5 h-5 text-indigo-600" />
                                    Your Students' Doubts
                                </h3>
                                <Link href="/student/discussion" className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                                    View All <Settings className="w-3 h-3" />
                                </Link>
                            </div>
                            <div className="space-y-4">
                                {doubts.length === 0 ? (
                                    <div className="bg-white p-6 rounded-xl border border-dashed border-slate-200 text-center text-sm text-slate-400">
                                        No active doubts from your students.
                                    </div>
                                ) : (
                                    doubts.slice(0, 5).map((doubt: any) => (
                                        <div key={doubt._id.toString()} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-200 transition">
                                            <div className="flex items-center gap-2 mb-2">
                                                <p className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded uppercase">Student Question</p>
                                                <span className="text-[9px] text-slate-400 font-bold">{new Date(doubt.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <p className="text-sm font-bold text-slate-900 mb-3 line-clamp-2 leading-snug">{doubt.question}</p>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] text-slate-400 italic">By {doubt.studentId?.name}</span>
                                                <Link
                                                    href={`/student/discussion`}
                                                    className="text-[11px] font-black text-indigo-600 uppercase tracking-widest hover:underline"
                                                >
                                                    Solve →
                                                </Link>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </section>

                        <section className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white shadow-xl">
                            <div className="flex items-center gap-2 mb-4">
                                <Star className="w-5 h-5 text-amber-400 fill-current" />
                                <h3 className="font-bold text-lg">Growth Stats</h3>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-xs mb-1.5 font-bold">
                                        <span className="text-indigo-100 uppercase tracking-wider text-[10px]">Community Hero Badge</span>
                                        <span>60%</span>
                                    </div>
                                    <div className="w-full bg-indigo-900/40 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-amber-400 h-full w-[60%] rounded-full shadow-[0_0_8px_rgba(251,191,36,0.6)]"></div>
                                    </div>
                                    <p className="text-[10px] text-indigo-200 mt-2 italic">
                                        Answer 5 more doubts to unlock this badge!
                                    </p>
                                </div>
                                <Link href="#" className="block w-full bg-white text-indigo-600 py-2.5 rounded-lg font-bold text-sm text-center shadow-lg hover:bg-slate-50 transition transform hover:-translate-y-0.5">
                                    Manage Profile
                                </Link>
                            </div>
                        </section>

                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                            <h4 className="font-bold text-slate-800 mb-2">Need Help?</h4>
                            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                                Get in touch with our admin support for any mentorship-related queries.
                            </p>
                            <button className="text-sm font-bold text-indigo-600 hover:underline">Contact Support</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
