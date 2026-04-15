import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Create Collection Schema
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },

    profileImage: {
      type: String,
      default: "",
    },
    galleryImages: {
      type: [String],
      default: [],
    },

    storageUsed: {
      type: Number,
      default: 0,
    },

    refreshToken: {
      type: String,
    },
    refreshTokenExpiresAt: {
      type: Date,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Secure password with bcrypt - Hash password before saving
userSchema.pre("save", async function () {
  const user = this;

  // Skip if password not modified
  if (!this.isModified("password")) return;

  try {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    console.log(error);
  }
});

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// Define model or collection name
export const User = new mongoose.model("User", userSchema);
