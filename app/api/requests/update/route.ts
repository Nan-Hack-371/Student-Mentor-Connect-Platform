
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

        if (!payload || payload.role !== 'mentor') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const mentorId = payload.id;
        const contentType = req.headers.get('content-type') || '';
        let requestId, status;

        if (contentType.includes('application/json')) {
            const body = await req.json();
            requestId = body.requestId;
            status = body.status;
        } else {
            const formData = await req.formData();
            requestId = formData.get('requestId');
            status = formData.get('status');
        }

        if (!requestId || !status) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        await dbConnect();

        // Verify this request belongs to this mentor
        const request = await RequestModel.findOne({
            _id: requestId.toString(),
            mentorId: mentorId.toString()
        });

        if (!request) {
            return NextResponse.json({ error: 'Request not found' }, { status: 404 });
        }

        request.status = status as any;
        await request.save();

        // Redirect back to dashboard
        const url = new URL('/mentor', req.url);
        return NextResponse.redirect(url);

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
