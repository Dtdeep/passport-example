import { Router } from "express";
import * as indexController from "../controller/indexController.js";

const indexRouter = new Router();

indexRouter.get("/", indexController.getIndexPage);

export default indexRouter;
