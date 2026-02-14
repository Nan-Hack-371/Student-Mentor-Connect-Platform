
import { z } from 'zod';

/**
 * SECURITY: Input Validation
 * We use Zod to strictly define what data we accept.
 * This prevents injection attacks and ensures data integrity.
 */

export const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    role: z.union([z.literal('student'), z.literal('mentor')]),
    field: z.string().min(2, 'Please select your field of study or profession'),
    interests: z.array(z.string()).default([]),
    careerGoals: z.string().optional(),
    skills: z.array(z.string()).optional(),
}).refine(data => {
    if (data.role === 'mentor' && (!data.skills || data.skills.length === 0)) {
        return false;
    }
    return true;
}, {
    message: "Experts/Mentors must list at least one skill",
    path: ["skills"]
});

export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'), // Don't leak length reqs here
});
