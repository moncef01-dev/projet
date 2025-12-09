import User from "../models/User.js";
import { checkPassword } from "../helpers/crypto.js";
import { CreateJWT } from "../middlewares/authMiddleware.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = "jwtsecret";

async function registerUser(req, res) {
  try {
    const newUser = new User(req.body);
    const createdUser = await newUser.save();
    res.status(200).json(createdUser);
  } catch (error) {
    console.error(error);
  }
}

const maxAge = 3 * 24 * 60 * 60 * 1000;

async function loginUser(req, res) {
  try {
    const fetchedUser = await User.findOne({ username: req.body.username });
    console.log(fetchedUser);

    if (!checkPassword(fetchedUser.password, req.body.password))
      return res.status(400).json({ message: "Wrong Password" });

    const token = CreateJWT({ username: fetchedUser.username }, JWT_SECRET);
    res.cookie("jwt", token, { httpOnly: true, maxAge: maxAge * 1000 });

    console.log(token);

    res.cookie("jwtoken", token, {
      httpOnly: true,
      maxAge: maxAge,
    });
 console.log(token)
    return res.status(200).json({ user: fetchedUser.username });
  } catch (error) {
    console.error(error);
  }
}

function verifyJWT(req, res, next) {
  const token = req.cookies?.jwtoken;
  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token"});
  }
}

export { registerUser, loginUser, verifyJWT };
