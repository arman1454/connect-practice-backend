import { Router } from "express";
import { catchAsync } from "../middlewares/error.js";
import auth from "../middlewares/auth.js";
import { getTasks, createTask,updateTask, deleteTask } from "../controllers/task.controller.js";
import { adminAuth } from "../middlewares/roleAuth.js";

const router = Router();

router.get("/:requestType", [auth], catchAsync(getTasks));
router.post("/:requestType",[auth,adminAuth], catchAsync(createTask));
router.put("/:requestType", [auth, adminAuth], catchAsync(updateTask));
router.delete("/", [auth, adminAuth], catchAsync(deleteTask));

export default router;