import { roles } from "../resources/enums.js";

/**
 * Middleware to authorize only admin-level users (MANAGER, ASSOCIATE).
 * Assumes `auth` middleware has already run and req.user exists.
 */
export async function adminAuth(req, res, next) {
  const allowedRoles = [roles.manager, roles.associate];

  if (req?.user?.role && allowedRoles.includes(req.user.role)) {
    return next();
  }

  return res.status(403).json({ status: "error", message: "Only authorized users can perform this action." });
}