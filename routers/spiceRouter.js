import { Router } from "express";
import {
    createSpice,
    getAllSpices
} from "../controller/spiceController.js"

const spiceRouter = Router()

spiceRouter.get("/", getAllSpices)

export default spiceRouter