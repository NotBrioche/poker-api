import express from "express";
import cors from "cors";
const swaggerUi = require("swagger-ui-express");

import tablesRouter from "./routes/tables";

import swaggerFile from "./swagger.json";

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.use("/tables", tablesRouter);
app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerFile));

export default app;
