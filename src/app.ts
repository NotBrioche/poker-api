import express from "express";
import cors from "cors";
const swaggerUi = require("swagger-ui-express");

import tableRouter from "./routes/tables";
import userRouter from "./routes/user";

import swaggerFile from "./swagger.json";

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.use(
  // #swagger.tags = ['Table']

  "/table",
  tableRouter
);

app.use(
  // #swagger.tags = ['User']

  "/user",
  userRouter
);

app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerFile));

export default app;
