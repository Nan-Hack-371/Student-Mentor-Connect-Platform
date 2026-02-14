
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import RequestModel from '@/models/Request';
import { verifyToken } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        const payload = await verifyToken(token as string);

        if (!payload || payload.role !== 'student') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const userId = payload.id;
        if (!userId) {
            return NextResponse.json({ error: 'User ID missing' }, { status: 401 });
        }

        const { mentorId, message } = await req.json();

        if (!mentorId || !message) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        await dbConnect();

        // Check for any active requests (pending or accepted)
        const existing = await RequestModel.findOne({
            studentId: userId,
            mentorId: mentorId,
            status: { $in: ['pending', 'accepted'] }
        });

        if (existing) {
            const message = existing.status === 'accepted'
                ? 'You are already connected with this mentor'
                : 'A pending request already exists for this mentor';
            return NextResponse.json({ error: message }, { status: 400 });
        }

        // Create new request with explicit status
        await RequestModel.create({
            studentId: userId,
            mentorId: mentorId,
            message,
            status: 'pending' // Enforce pending status on creation
        });

        return NextResponse.json({ message: 'Request sent successfully' });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
