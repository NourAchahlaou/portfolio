import jwt from 'jsonwebtoken';

export const protect = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorised — no token' });
  }
  // jwt.verify throws JsonWebTokenError / TokenExpiredError —
  // both are handled by the global errorHandler
  const token = header.split(' ')[1];
  req.user = jwt.verify(token, process.env.JWT_SECRET);
  next();
};
