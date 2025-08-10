import bcrypt from 'bcrypt';
import userModel, { userRoles } from '../../DB/models/user.model.js';
import jwt from 'jsonwebtoken';

// ===== Register User =====
export const registerUser = async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const newUser = await userModel.create({
      email,
      password: hashedPassword,
      name,
      role,
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== Login User =====
export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });
  if (!user) {
    throw new Error(`Email Doesn't exist or Not Confirmed`);
  }

  const match = bcrypt.compareSync(password, user.password);
  if (!match) {
    throw new Error(`Password don't match`);
  }

  const secret =
    user.role === userRoles.member ? 'hany__wassabi' : 'hany__wassabi__admin';

  const access_token = jwt.sign({ id: user._id, email }, secret, {
    expiresIn: 60 * 30,
  });

  return res.status(200).json({ message: 'Login Success', access_token });
};

// ===== Get Profile =====
export const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
