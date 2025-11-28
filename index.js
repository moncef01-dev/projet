import express from "express"
import { config } from "dotenv"
config()

// const __dirname = import.meta.dirname

const PORT = process.env.PORT

const App = express()


App.listen(PORT, () => {
    console.log(`Running on http://localhost:${PORT}`);
    
})