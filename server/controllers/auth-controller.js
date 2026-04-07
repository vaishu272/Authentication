import { User } from "../models/user-model.js";
import { generateToken } from "../utils/generate-token.js";

export const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    // Check existing user
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    // Create user
    const userCreated = await User.create({
      username,
      email,
      phone,
      password,
    });

    const token = generateToken(userCreated);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: userCreated,
      userId: userCreated._id.toString(),
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
      stack: error.stack,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (!userExist) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    // bcrypt.compare by function
    const isMatch = await userExist.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = generateToken(userExist);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production https
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      userId: userExist._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const user = async (req, res) => {
  try {
    const userData = req.user;
    return res.status(200).json({ userData });
  } catch (error) {
    console.log(`Error from the user route: ${error}`);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { username, phone, email } = req.body;

    // optional duplicate email check
    const existingEmail = await User.findOne({
      email,
      _id: { $ne: userId },
    });

    if (existingEmail) {
      return res.status(400).json({
        message: "Email already in use",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { username, phone, email },
      { new: true },
    ).select("-password");

    res.status(200).json({
      success: true,
      userData: updatedUser,
      message: "Profile updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Profile update failed",
    });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });

    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};
