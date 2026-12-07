import express, { Router } from "express";
import { ChatController } from "../../controllers/chat/controller";

export class ChatRoutes {
  private router: Router;

  private chatController: ChatController;

  constructor () {
    this.router = express.Router();
    this.chatController = new ChatController();
  }

  get routes(): Router {
    this.router.post("/", this.chatController.sendMessage);
    return this.router;
  }
}