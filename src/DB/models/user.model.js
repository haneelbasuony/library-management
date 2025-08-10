import mongoose from 'mongoose';
export const userRoles = {
  member: 'member',
  admin: 'admin',
};
const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    role: {
      type: String,
      enum: Object.values(userRoles),
      default: userRoles.user,
    },
  },
  { timestamps: true }
);

const userModel = mongoose.models.User || mongoose.model('User', userSchema);
export default userModel;
