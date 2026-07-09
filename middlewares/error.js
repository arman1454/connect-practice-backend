import { AppError } from "../utils/error.js";

export const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

export const errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    console.log({ err });
    return res.status(err.statusCode).json({ status: "error", message: err.message });
  }

  console.error("Unexpected Error:", err);
  res.status(500).json({ status: "error", message: "Internal server error." });
};