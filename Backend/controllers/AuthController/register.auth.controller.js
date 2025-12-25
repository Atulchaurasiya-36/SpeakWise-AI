import User from '../../models/user.models.js';
import bcrypt from 'bcrypt';

export const register = async (req, res) => {
  const { userName, email, password } = req.body;

  try {
    // check if user already registered
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      userName,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.log("Something went wrong in registration", err);
    res.status(500).json({
      message: "Something went wrong while registering",
      error: err.message
    });
  }
};
