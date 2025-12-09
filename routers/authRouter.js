import { Router } from "express";
import { registerUser, loginUser } from "../controller/authController.js";
import { securePass } from "../middlewares/authMiddleware.js";
import { verifyJWT } from "../controller/authController.js";

const authRouter = Router();

authRouter.post("/register", securePass, registerUser);
authRouter.post("/login", loginUser);

authRouter.get("/protected", verifyJWT , (req, res) => {
  res.json({ message: "Access granted", user: req.user });
});

export default authRouter;
