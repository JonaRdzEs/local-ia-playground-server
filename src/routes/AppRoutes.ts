import express, { Router } from "express";
import { ChatRoutes } from "./chat/routes";

export class AppRoutes {
  private router: Router;

  private chatRoutes: ChatRoutes;

  constructor () {
    this.router = express.Router();
    this.chatRoutes = new ChatRoutes();
  }

  get routes(): Router {
    this.router.use("/chat", this.chatRoutes.routes);
    return this.router;
  }
}