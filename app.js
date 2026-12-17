import express from "express";
import indexRouter from "./routes/indexRouter.js";
import connectPgSimple from "connect-pg-simple";
import session from "express-session";
import pool from "./db/pool.js";
import path from "node:path";

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);

app.listen(process.env.PORT, (error) => {
  if (error) {
    console.log("Your express app got into an accident");
    console.log(error);
  }
  console.log("Your Express is well and running");
});
