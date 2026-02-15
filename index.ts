import dotenv from "dotenv";
import express from "express";
import root from "./src/main";
dotenv.config()
const app = express();

(async () => {
    await root(app)
    app.listen(process.env.PORT, () => {
        console.log(`server is running at => http://localhost:${process.env.PORT}`);
    })
})()
