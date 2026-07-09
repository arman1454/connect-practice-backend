import { Router } from "express";
import { catchAsync } from "../middlewares/error.js";
import { signToken } from "../utils/jwt.js";
import { BadRequestError } from "../utils/error.js";

const router = Router();

/**
 * Dummy login — no real password check.
 * Body: { userId, role }
 */
router.post(
  "/login",
  catchAsync(async (req, res) => {
    const { userId, role } = req.body;

    if (!userId || !role) {
      throw new BadRequestError("userId and role are required.");
    }

    const token = signToken({ id: userId, role });

    return res.json({ token });
  }),
);

export default router;
