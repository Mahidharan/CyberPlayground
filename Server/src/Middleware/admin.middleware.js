import { ApiError } from "../Utils/ApiError.js";

export const isAdmin = (req, res, next) => {
  // Safety check
  if (!req.user) {
    throw new ApiError(401, "Unauthorized: user not authenticated");
  }

  if (req.user.role !== "admin") {
    throw new ApiError(403, "Forbidden: admin access only");
  }

  next();
};
