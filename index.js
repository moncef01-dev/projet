import express from "express";
import { config } from "dotenv";
// import { sayHello } from "./middlewares/testingMiddleware.js"
import { securePass } from "./middlewares/authMiddleware.js";
import { checkPassword } from "./helpers/crypto.js";
import cookieParser from "cookie-parser";
import User from "./models/User.js";
import authRouter from "./routers/authRouter.js";

import connectDB from "./helpers/connectDB.js";
config();

connectDB(process.env.DATABASE_NAME);

// const __dirname = import.meta.dirname

const PORT = process.env.PORT;

const App = express();
App.use(express.urlencoded({ extended: true }));
App.use(express.json());

// App.use("/", sayHello)
// App.get("/", (req, res) => {
//     console.log("Hello from App.js")
// })

App.use("/signup", securePass);
App.post("/signup", async (req, res, next) => {
  try {
    const newUser = new User(req.body);
    const createdUser = await newUser.save();
    res.status(201).json(createdUser);
    next();
  } catch (error) {
    console.error(error);
  }
});

App.post("/login", async (req, res, next) => {
  try {
    const fetchedUser = await User.findOne({ username: req.body.username });
    console.log(fetchedUser);
    if (checkPassword(fetchedUser.password, req.body.password))
      return res
        .status(200)
        .json({ message: `Welcome Back ${fetchedUser.username}` });
    return res.status(400).json({ message: "Wrong Password" });
  } catch (error) {
    console.error(error);
  }
});
App.use(cookieParser());

App.use("/", authRouter);

App.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`);
});
