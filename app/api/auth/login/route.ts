
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { verifyPassword, signToken } from '@/lib/auth';
import { loginSchema } from '@/lib/validators';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // 1. Validation
        const validation = loginSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
        }

        await dbConnect();

        const { email, password } = validation.data;

        // 2. Find User
        const user = await User.findOne({ email });

        // 3. SECURITY: Generic Error Message
        // Don't say "User not found" or "Wrong password".
        // This prevents attackers from guessing which emails exist in your system.
        if (!user) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // 4. SECURITY: Verify Password
        const isValid = await verifyPassword(password, user.password);
        if (!isValid) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // 5. SECURITY: Generate JWT
        const token = await signToken({
            id: user.id, // Use string virtual
            role: user.role,
            name: user.name
        });

        // 6. Set Cookie (HTTPOnly)
        // This prevents JavaScript in the browser from reading the token (XSS protection)
        (await cookies()).set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 86400, // 1 day
            path: '/',
        });

        return NextResponse.json({
            message: 'Login successful',
            user: {
                id: user.id, // Use string virtual
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error: any) {
        console.error('Login Error:', error.message);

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
