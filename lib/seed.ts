import dbConnect from './db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function seedMentors() {
    await dbConnect();

    const mentorCount = await User.countDocuments({ role: 'mentor' });

    if (mentorCount === 0) {
        console.log('No mentors found. Seeding default mentors...');

        const hashedDummyPassword = await bcrypt.hash('password123', 10);

        const defaultMentors = [
            {
                name: "Aarav Sharma",
                email: "aarav@example.com",
                password: hashedDummyPassword,
                role: "mentor",
                field: "Cybersecurity",
                skills: ["Network Security", "Ethical Hacking", "OWASP"],
                availability: true,
                badges: ["Best for Beginners"]
            },
            {
                name: "Priya Verma",
                email: "priya@example.com",
                password: hashedDummyPassword,
                role: "mentor",
                field: "Web Development",
                skills: ["React", "Next.js", "JavaScript"],
                availability: true,
                badges: ["Best for Beginners"]
            },
            {
                name: "Rohit Iyer",
                email: "rohit@example.com",
                password: hashedDummyPassword,
                role: "mentor",
                field: "UI/UX Design",
                skills: ["Figma", "Wireframing", "User Research"],
                availability: true,
                badges: ["Best for Beginners"]
            },
            {
                name: "Neha Kapoor",
                email: "neha@example.com",
                password: hashedDummyPassword,
                role: "mentor",
                field: "Data Science",
                skills: ["Python", "Machine Learning", "Pandas"],
                availability: true,
                badges: ["Best for Beginners"]
            },
            {
                name: "Kunal Mehta",
                email: "kunal@example.com",
                password: hashedDummyPassword,
                role: "mentor",
                field: "Career Guidance",
                skills: ["Resume Building", "Interview Prep"],
                availability: true,
                badges: ["Best for Beginners"]
            }
        ];

        try {
            await User.insertMany(defaultMentors);
            console.log('Default mentors seeded successfully.');
        } catch (error) {
            console.error('Error seeding default mentors:', error);
        }
    }
}
