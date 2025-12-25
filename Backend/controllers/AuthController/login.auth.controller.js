import jwt from 'jsonwebtoken';
import User from '../../models/user.models.js';
import bcrypt from 'bcrypt';

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(404).json({ message: "User not found, please register" });
    }

    const isPasswordMatch = await bcrypt.compare(password, existingUser.password);

    if (!isPasswordMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // ✅ Generate JWT token
    const token = jwt.sign(
      { id: existingUser._id },       // payload
      process.env.JWT_SECRET,          // secret key
      { expiresIn: '7d' }             // token validity
    );

    res.status(200).json({ 
      message: "Login successfully", 
      token, 
      user: { id: existingUser._id, userName: existingUser.userName, email: existingUser.email }
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Something went wrong in login logic",
      error: err.message
    });
  }
};
