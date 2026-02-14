
import { cookies } from 'next/headers';
import Link from 'next/link';
import { ArrowLeft, BookOpen, ExternalLink, User } from 'lucide-react';
import dbConnect from '@/lib/db';
import Resource from '@/models/Resource';

export const dynamic = 'force-dynamic';

async function getResources() {
    await dbConnect();
    // We need to populate 'addedBy' to show Mentor name, but ensure User model is registered
    // Importing User model ensures it's registered in Mongoose
    // We use require or just rely on global registration if dbConnect worked.
    // Best practice: import User model.
    await import('@/models/User');
    return await Resource.find({}).populate('addedBy', 'name').sort({ createdAt: -1 });
}

export default async function StudentResources() {
    const resources = await getResources();

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="max-w-5xl mx-auto">
                <Link href="/student/dashboard" className="text-sm text-slate-500 hover:text-indigo-600 flex items-center gap-1 mb-6">
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Link>

                <h1 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                    <BookOpen className="w-7 h-7 text-indigo-600" />
                    Learning Resources
                </h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {resources.map((res: any) => (
                        <div key={res._id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition group">
                            <h3 className="font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition">
                                {res.title}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                                <User className="w-3 h-3" />
                                <span>Shared by {res.addedBy?.name || 'Unknown'}</span>
                            </div>
                            <a
                                href={res.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800"
                            >
                                Open Link <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>
                    ))}

                    {resources.length === 0 && (
                        <div className="col-span-full text-center py-12 text-slate-500 bg-white rounded-xl border border-dashed border-slate-300">
                            No resources shared yet. Ask your mentors to add some!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
