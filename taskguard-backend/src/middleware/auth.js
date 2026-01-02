import createLogger from '../utils/logger.js';

const logger = createLogger();

export default function createAuthMiddleware({ security }) {
  return (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer Token
    if (!token) {
      return res.status(401).json({
        status: "failed",
        message: "Access denied: Please log in first"
      });
    }

    try {
      const decoded = security.verifyToken(token);
      if (!decoded) {
        throw new Error("Token is invalid or expired");
      }
      req.user = decoded;
      next();
    } catch (err) {
      logger.error(`Token Verification Failure: ${err.message}`);
      res.status(403).json({
        status: "failed",
        message: "Invalid token, please log in again"
      });
    }
  };
}