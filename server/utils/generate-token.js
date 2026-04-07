import jwt from "jsonwebtoken";

// Json web token
export const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user._id.toString(),
      isAdmin: user.isAdmin,
    },
    process.env.JWT_SECRET_KEY,
    {
      expiresIn: "30d",
    },
  );
};
