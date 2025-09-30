import jwt from 'jsonwebtoken';
import User from '../Model/USerModel.js';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/env.js';



export const register = async (req, res) => {
  try {
    const {  email, password } = req.body;

    // cek kalau email udah ada
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "Email sudah terdaftar" });
    }

    // bikin user baru
    const user = new User({  email, password });
    await user.save(); // auto hash password kalau schema lo pakai pre('save')

    // bikin token langsung setelah register
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    res.status(201).json({
      success: true,
      message: "Registrasi berhasil",
      token,
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Registrasi gagal",
      error: error.message,
    });
  }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ success: false, message: 'Email atau password salah' });
        }

        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        res.json({
            success: true,
            message: 'Login berhasil',
            token,
            user: {
                id: user._id,
                email: user.email,
            },
        });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Login gagal', error: error.message });
    }
};