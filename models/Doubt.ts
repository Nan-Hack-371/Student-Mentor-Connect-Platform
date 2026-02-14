import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IDoubt extends Document {
    studentId: mongoose.Types.ObjectId;
    mentorId?: mongoose.Types.ObjectId;
    field: string;
    question: string;
    answer?: string;
    status: 'open' | 'resolved';
    createdAt: Date;
}

const DoubtSchema = new Schema<IDoubt>({
    studentId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    mentorId: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
    field: {
        type: String,
        required: true
    },
    question: {
        type: String,
        required: true
    },
    answer: {
        type: String
    },
    status: {
        type: String,
        enum: ['open', 'resolved'],
        default: 'open'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
});

const Doubt: Model<IDoubt> = mongoose.models.Doubt || mongoose.model<IDoubt>('Doubt', DoubtSchema);

export default Doubt;
