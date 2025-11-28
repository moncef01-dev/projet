import express from "express"
import { config } from "dotenv"
import { sayHello } from "./middlewares/testingMiddleware.js"
config()

// const __dirname = import.meta.dirname

const PORT = process.env.PORT

const App = express()

App.use("/", sayHello)
App.get("/", (req, res) => {
    console.log("Hello from App.js")
})

App.listen(PORT, () => {
    console.log(`Running on http://localhost:${PORT}`);
    
})