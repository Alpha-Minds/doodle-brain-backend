import jwt from "jsonwebtoken";
import { ApiError } from "../lib/api.error.js";
export function auth(req, res, next) {
  const authHeaders = req.headers["authorization"];
  const token = authHeaders.split(" ")[1];
  try {
    jwt.verify(token, process.env.AUTH_SECRET, (err, decode) => {
      if (err) throw ApiError("Forbidden", 403);
      req.userId = decode.userId;
      next();
    });
  } catch (err) {
    next(err);
  }
}
