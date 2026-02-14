import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { verifyToken } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        const payload = await verifyToken(token as string);

        if (!payload || payload.role !== 'student') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { mentorId, rating } = await req.json();
        if (!mentorId || !rating || rating < 1 || rating > 5) {
            return NextResponse.json({ error: 'Invalid rating' }, { status: 400 });
        }

        await dbConnect();

        // Update Mentor's Rating
        // We use $inc to atomically update total and count
        const mentor = await User.findByIdAndUpdate(
            mentorId,
            {
                $inc: {
                    'rating.total': rating,
                    'rating.count': 1
                }
            },
            { new: true }
        );

        if (!mentor) {
            return NextResponse.json({ error: 'Mentor not found' }, { status: 404 });
        }

        // Potential logic: Reward badge if rating is high after many reviews
        if (mentor.rating.count >= 5 && (mentor.rating.total / mentor.rating.count) >= 4.5) {
            await User.findByIdAndUpdate(mentorId, {
                $addToSet: { badges: 'Top Rated' }
            });
        }

        return NextResponse.json({ message: 'Rating submitted successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}
