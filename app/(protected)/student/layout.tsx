import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/auth';

export default async function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const cookieStore = await cookies();
    const token = (await cookieStore).get('token')?.value;

    if (!token) {
        redirect('/login');
    }

    const payload = await verifyToken(token as string);

    if (!payload || payload.role !== 'student') {
        redirect('/login');
    }

    return <>{children}</>;
}
