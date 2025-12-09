import { createSecuredPass } from "../helpers/crypto.js";
import jwt from "jsonwebtoken";

function securePass(req, res, next) {
  console.log(req.body);
  req.body.password = createSecuredPass(req.body.password);
  next();
}

function CreateJWT(payload, secret) {
  return jwt.sign(payload, secret, {
    expiresIn: "1h",
  });
}



export { securePass, CreateJWT, };