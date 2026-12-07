import { Request } from "express";

export interface SendMessageRequest extends Request {
  body: {
    message: string;
  };
}