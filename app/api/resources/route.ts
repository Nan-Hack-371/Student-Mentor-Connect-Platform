
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import Resource from '@/models/Resource';
import { verifyToken } from '@/lib/auth';

// GET: Fetch all resources
export async function GET() {
    await dbConnect();
    const resources = await Resource.find({}).populate('addedBy', 'name');
    return NextResponse.json(resources);
}

// POST: Add a resource (Mentor only)
export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        const payload = await verifyToken(token as string);

        if (!payload || payload.role !== 'mentor') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const mentorId = payload.id;
        if (!mentorId) {
            return NextResponse.json({ error: 'Mentor ID missing' }, { status: 401 });
        }

        const { title, link } = await req.json();

        if (!title || !link) {
            return NextResponse.json({ error: 'Title and Link are required' }, { status: 400 });
        }

        await dbConnect();

        const resource = await Resource.create({
            title,
            link,
            addedBy: mentorId.toString()
        });

        return NextResponse.json(resource, { status: 201 });

    } catch (error) {
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}
