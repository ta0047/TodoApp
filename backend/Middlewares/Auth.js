import jwt from "jsonwebtoken";
import { User } from "../Models/User.Model.js";

export const AuthUser = async (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.status(401).json({ msg: "Not Authorized" });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Handle both old tokens (with email) and new tokens (with id)
    if (decoded.id) {
      req.user = { id: decoded.id };
    } else if (decoded.email) {
      const user = await User.findOne({ email: decoded.email });
      if (!user) {
        return res.status(401).json({ msg: "User not found" });
      }
      req.user = { id: user._id };
    } else {
      return res.status(401).json({ msg: "Invalid token payload" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ msg: "Invalid or Expired Token" });
  }
};

