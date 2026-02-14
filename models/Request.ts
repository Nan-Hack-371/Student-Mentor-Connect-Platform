
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IRequest extends Document {
    studentId: mongoose.Types.ObjectId;
    mentorId: mongoose.Types.ObjectId;
    status: 'pending' | 'accepted' | 'rejected';
    message: string;
    createdAt: Date;
}

const RequestSchema = new Schema<IRequest>({
    studentId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    mentorId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default: 'pending'
    },
    message: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
});

const Request: Model<IRequest> = mongoose.models.Request || mongoose.model<IRequest>('Request', RequestSchema);

export default Request;
