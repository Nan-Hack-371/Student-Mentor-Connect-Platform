import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import Doubt from '@/models/Doubt';
import { verifyToken } from '@/lib/auth';

export async function GET(req: Request) {
    try {
        await dbConnect();

        const cookieStore = await cookies();
        const token = (await cookieStore).get('token')?.value;
        const payload = await verifyToken(token as string);

        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const field = searchParams.get('field');

        let filter: any = field ? { field } : {};

        // ISSUE 5 logic: If mentor, scope to accepted students ONLY
        if (payload.role === 'mentor') {
            const RequestModel = (await import('@/models/Request')).default;
            const acceptedRequests = await RequestModel.find({
                mentorId: payload.id,
                status: 'accepted'
            });
            const acceptedStudentIds = acceptedRequests.map(r => r.studentId);

            filter.studentId = { $in: acceptedStudentIds };
        }

        const doubts = await Doubt.find(filter)
            .populate('studentId', 'name')
            .populate('mentorId', 'name')
            .sort({ createdAt: -1 });

        return NextResponse.json(doubts);
    } catch (error) {
        console.error('Doubt Fetch Error:', error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        const payload = await verifyToken(token as string);

        if (!payload || payload.role !== 'student') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { question, field } = await req.json();
        if (!question || !field) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        await dbConnect();
        const doubt = await Doubt.create({
            studentId: payload.id.toString(),
            question,
            field,
            status: 'open'
        });

        return NextResponse.json(doubt, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        const payload = await verifyToken(token as string);

        if (!payload || payload.role !== 'mentor') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { doubtId, answer } = await req.json();
        if (!doubtId || !answer) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        await dbConnect();
        const doubt = await Doubt.findByIdAndUpdate(
            doubtId,
            {
                mentorId: payload.id.toString(),
                answer,
                status: 'resolved'
            },
            { new: true }
        );

        return NextResponse.json(doubt);
    } catch (error) {
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}
