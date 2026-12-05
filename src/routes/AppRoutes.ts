import express, { Router } from "express";

export class AppRoutes {
  private router: Router;

  constructor () {
    this.router = express.Router();
  }

  get routes(): Router {
    this.router.get("/", (req, res) => {
      res.send("Hello World!!!!!!");
    });
    return this.router;
  }
}