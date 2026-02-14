
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'student' | 'mentor';
    skills: string[];
    field: string;
    interests: string[];
    careerGoals?: string;
    // New Fields for Completion Phase
    availability: boolean;
    badges: string[];
    progress: number; // Student progress percentage
    completedSteps: string[]; // IDs or names of completed roadmap steps
    rating: {
        total: number;
        count: number;
    };
    createdAt: Date;
}

const UserSchema = new Schema<IUser>({
    name: { type: String, required: [true, 'Name is required'] },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    role: {
        type: String,
        enum: ['student', 'mentor'],
        required: [true, 'Role is required']
    },
    skills: {
        type: [String],
        default: []
    },
    field: {
        type: String,
        required: [true, 'Field of study/profession is required']
    },
    interests: {
        type: [String],
        default: []
    },
    careerGoals: {
        type: String
    },
    availability: {
        type: Boolean,
        default: true
    },
    badges: {
        type: [String],
        default: []
    },
    progress: {
        type: Number,
        default: 0
    },
    completedSteps: {
        type: [String],
        default: []
    },
    rating: {
        total: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
});

// Prevent model overwrite upon hot reload
const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
