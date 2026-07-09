import cors from "cors";

/**
 * Initialize CORS middleware
 * @param {expressapp} app The express app.
 */
export default function (app) {
  app.use(cors());
}