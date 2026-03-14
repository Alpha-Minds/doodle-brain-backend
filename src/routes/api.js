import express from "express";
import { userRouter } from "./user.routes.js";

const router = express.Router();

router.use("/user",userRouter)

router.get("/status", (req, res) => {
  res.json({
    status: "ok",
    message: "Server working",
  });
});

export default router;