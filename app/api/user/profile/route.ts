import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { verifyToken } from '@/lib/auth';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        const payload = await verifyToken(token as string);

        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const user = await User.findById(payload.id).select('-password');
        return NextResponse.json(user);
    } catch (error) {
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        const payload = await verifyToken(token as string);

        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { availability, progress, badge, step, totalSteps } = await req.json();

        await dbConnect();
        const updateData: any = {};

        // If mentor is updating availability
        if (typeof availability === 'boolean') {
            updateData.availability = availability;
        }

        // Handle step-based progress if a step is provided
        if (step) {
            const user = await User.findById(payload.id);
            if (user) {
                const currentSteps = user.completedSteps || [];
                const isCompleted = currentSteps.includes(step);

                let newSteps;
                if (isCompleted) {
                    newSteps = currentSteps.filter(s => s !== step);
                } else {
                    newSteps = [...currentSteps, step];
                }

                updateData.completedSteps = newSteps;
                // progress = (completedSteps / totalSteps) * 100
                if (totalSteps > 0) {
                    updateData.progress = Math.round((newSteps.length / totalSteps) * 100);
                }
            }
        } else if (typeof progress === 'number') {
            // Direct progress update (fallback)
            updateData.progress = Math.min(100, Math.max(0, progress));
        }

        // If adding a badge (simplified logic)
        if (badge) {
            updateData.$addToSet = { badges: badge };
        }

        const user = await User.findByIdAndUpdate(
            payload.id.toString(),
            updateData,
            { new: true }
        ).select('-password');

        return NextResponse.json(user);
    } catch (error) {
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}
