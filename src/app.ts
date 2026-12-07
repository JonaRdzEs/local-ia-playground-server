import express, { Application } from "express";
import { AppRoutes } from "./routes/AppRoutes";
import { envs } from "./constants";

const { PORT } = envs;

const app: Application = express();
const appRoutes = new AppRoutes();

app.use(express.json());

app.use("/api", appRoutes.routes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});