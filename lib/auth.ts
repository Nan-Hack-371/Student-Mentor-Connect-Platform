
import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';

/**
 * SECURITY: Password Hashing
 * Never store passwords in plain text!
 * We use bcrypt to hash passwords securely.
 */
export async function hashPassword(password: string): Promise<string> {
    const saltRounds = 10; // Standard security level
    return await bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
}

/**
 * SECURITY: JWT (JSON Web Token)
 * This is the "ID Card" we give to users after login.
 * We use 'jose' library for Next.js edge compatibility.
 */

const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || 'fallback_secret_do_not_use_in_production'
);

export async function signToken(payload: any) {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('1d') // Token expires in 1 day
        .sign(JWT_SECRET);
}

export async function verifyToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload as any;
    } catch (error) {
        return null; // Invalid token
    }
}
