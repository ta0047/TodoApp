import { User } from '../Models/User.Model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

//get all users
export const getAllusers = async (req, res) => {
    try {
        const user = await User.findOne();
        if (!user) {
            return res.status(404).json({ msg: "No User found" })
        } else {
            return res.status(200).json(user)
        }
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
//get single user

export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: "User not found" })
        }
        return res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
// create user
export const createUser = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(400).json({ msg: "User already exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.status(201).json({ user: newUser, token });

    } catch (error) {
        res.status(500).json({ error: error.message })
    }

}

//update user
export const updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: "User not found" });
        }
        const { username, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const updateUser = await User.findByIdAndUpdate(req.params.id, { username, email, password: hashedPassword });
        if (!updateUser) {
            return res.status(400).json({ msg: "Unable to update user" });
        }
        return res.status(200).json({ msg: "User updated successfully" })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// delete user
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: "User not found" })
        }
        return res.status(200).json({ msg: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ msg: "user not found" });
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(400).json({ msg: "invalid credentials" });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.status(200).json({ msg: "login successfull", user: user, token });
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const logoutUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ msg: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ msg: "Unauthorized: Invalid token format" });
    }

    // Optional: Add token blacklist logic here if using JWT
    return res.status(200).json({ msg: "Logout Successful" });

  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ error: error.message });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const token = jwt.sign({ id: req.user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
