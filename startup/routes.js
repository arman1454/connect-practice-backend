import tasks from "../routes/tasks.routes.js";
import auth from "../routes/auth.route.js";

/**
 * Initialize express routes
 * @param {expressapp} app The express app.
 */
export default function (app) {
  app.get("/", (req, res) => {
    res.json({ message: "Server is alive" });
  });

  app.use("/auth", auth);
  app.use("/tasks", tasks);
}