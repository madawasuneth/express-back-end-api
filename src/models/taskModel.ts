import mongoose, { Document, Schema } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  startDate: Date;
  duration: number; // in minutes
  assigneeId: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  attachment?: string; // file path or filename
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ['pending', 'in_progress', 'completed'], default: 'pending' },
    startDate: { type: Date, required: true },
    duration: { type: Number, required: true },
    assigneeId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    attachment: { type: String }, // file path or filename
  },
  { timestamps: true }
);

export default mongoose.model<ITask>('Task', taskSchema);
