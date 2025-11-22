import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectdb from "./connectdb/db.js";
import authroutes from "./router/authroutes.js";

dotenv.config();

connectdb();

const app = express();

app.use(express.json());

app.use(cors());

 app.use("/api/users",authroutes)

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server connected ${PORT}`);
});
