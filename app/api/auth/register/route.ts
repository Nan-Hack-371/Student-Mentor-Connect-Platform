
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { hashPassword } from '@/lib/auth';
import { registerSchema } from '@/lib/validators';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // 1. SECURITY: Input Validation
        const validation = registerSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.issues[0].message },
                { status: 400 }
            );
        }

        const { name, email, password, role, skills, field, interests, careerGoals } = validation.data;

        await dbConnect();

        // 2. Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { error: 'User already exists' },
                { status: 400 }
            );
        }

        // 3. SECURITY: Password Hashing
        const hashedPassword = await hashPassword(password);

        // 4. Create User
        await User.create({
            name,
            email,
            password: hashedPassword, // Store hash, not plain text
            role,
            field,
            interests,
            careerGoals,
            skills: role === 'mentor' ? skills : [], // Only mentors have skills
            availability: true, // Default to available
            badges: [], // Start with no badges
            progress: 0, // Initial student progress
        });

        return NextResponse.json(
            { message: 'User registered successfully' },
            { status: 201 }
        );

    } catch (error: any) {
        console.error('Registration Error:', error.message);

        // Return a readable error instead of generic 500 if it's a known issue (like DB connection)
        const errorMessage = error.message.includes('Database connection failed')
            ? 'Our database is currently unavailable. Please ensure MongoDB is running.'
            : 'Internal Server Error';

        return NextResponse.json(
            { error: errorMessage },
            { status: 500 }
        );
    }
}
