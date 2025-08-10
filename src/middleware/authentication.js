// middleware/auth.js
import jwt from 'jsonwebtoken';
import userModel from '../DB/models/user.model.js';

export const auth = async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    if (!authorization) {
      return res
        .status(401)
        .json({ message: 'Authorization header is missing' });
    }

    const [prefix, token] = authorization.split(' ');
    if (!prefix || !token) {
      return res.status(401).json({ message: 'Token is missing or malformed' });
    }

    // Select secret based on prefix
    let signature;
    if (prefix.toLowerCase() === 'bearer') {
      signature = 'hany__wassabi';
    } else if (prefix.toLowerCase() === 'admin') {
      signature = 'hany__wassabi__admin';
    } else {
      return res.status(401).json({ message: 'Invalid token prefix' });
    }

    // Verify token
    const decoded = jwt.verify(token, signature);

    // Find user in DB
    const user = await userModel.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: 'User does not exist' });
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: err.message });
  }
};
