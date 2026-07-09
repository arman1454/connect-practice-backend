import { verifyToken } from "../utils/jwt.js";
import { UnauthorizedError } from "../utils/error.js";

/**
 * Simplified auth middleware for learning purposes.
 * Verifies a JWT signed with our own secret (no Supabase/JWKS involved)
 * and attaches the decoded payload to req.user.
 */
export default function auth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return next(new UnauthorizedError("Auth token required."));
  }

  try {
    const payload = verifyToken(token); // { id, role, iat, exp }
    req.user = payload;
    return next();
  } catch (error) {
    console.log("auth error:", error.message);
    return next(new UnauthorizedError("Invalid or expired token."));
  }
}