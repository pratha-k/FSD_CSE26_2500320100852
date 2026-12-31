import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['student', 'recruiter'],
      required: true,
    },
    // Student-specific fields
    college: { type: String, trim: true },
    course: { type: String, trim: true },
    graduationYear: { type: String, trim: true },
    resumeUrl: { type: String, trim: true },
    savedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Job' }],
    // Recruiter-specific fields
    companyName: { type: String, trim: true },
    companyDescription: { type: String, trim: true },
    companyLocation: { type: String, trim: true },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;
