import parser from "./startup/parser.js";
import routes from "./startup/routes.js";
import rawRoutes from "./startup/raw-routes.js";
import cors from "./startup/cors.js";

import express from "express";
import dotenv from "dotenv";

import { errorHandler } from "./middlewares/error.js";
import { NotFoundError } from "./utils/error.js";

dotenv.config();

const app = express();
app.set("trust proxy", true);

cors(app);
rawRoutes(app);
parser(app);
routes(app);

app.all("*", (req, res, next) => {
  next(new NotFoundError(`Cannot find ${req.originalUrl} on this server.`));
});

app.use(errorHandler);

const port = parseInt(process.env.PORT) || 8080;
app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
