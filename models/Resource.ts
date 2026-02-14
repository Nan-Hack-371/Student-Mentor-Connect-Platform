
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IResource extends Document {
    title: string;
    link: string;
    description?: string;
    addedBy: mongoose.Types.ObjectId;
    field?: string;
    createdAt: Date;
}

const ResourceSchema = new Schema<IResource>({
    title: {
        type: String,
        required: true
    },
    link: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    addedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    field: {
        type: String,
        default: 'General'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
});

const Resource: Model<IResource> = mongoose.models.Resource || mongoose.model<IResource>('Resource', ResourceSchema);

export default Resource;
