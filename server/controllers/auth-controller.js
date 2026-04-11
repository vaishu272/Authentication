import { User } from "../models/user-model.js";
import { hashToken } from "../utils/hash-token.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generate-token.js";

export const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    // Check existing user
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    // Create user
    await User.create({
      username,
      email,
      phone,
      password,
    });

    return res.status(201).json({
      message: "User registered successfully. Please login.",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
      stack: error.stack,
    });
  }
};

export const refreshAccessToken = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ message: "No refresh token" });
    }

    const hashedIncoming = hashToken(refreshToken);
    const user = await User.findOne({ refreshToken: hashedIncoming });

    if (!user) {
      return res
        .status(401)
        .json({ message: "Invalid or expired refresh token" });
    }

    const newAccessToken = generateAccessToken(user);

    return res.status(200).json({
      accessToken: newAccessToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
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

    const accessToken = generateAccessToken(userExist);
    const refreshToken = generateRefreshToken();

    // store hashed refresh token in DB
    userExist.refreshToken = hashToken(refreshToken);
    userExist.refreshTokenExpiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000,
    );
    await userExist.save();

    // send refresh token in secure cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      accessToken,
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

export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      const hashedIncoming = hashToken(refreshToken);
      await User.findOneAndUpdate(
        { refreshToken: hashedIncoming },
        { refreshToken: null },
      );
    }

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Logout failed",
    });
  }
};
