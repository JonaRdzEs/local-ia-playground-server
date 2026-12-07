import { Response } from "express";
import { HTTPStatusCodes, SendMessageRequest, ChatResponse } from "../../types";
import { ChatService } from "../../services/chat/service";

export class ChatController {
  private chatService: ChatService;

  constructor() {
    this.chatService = new ChatService();
  }

  sendMessage = async (req: SendMessageRequest, res: Response<ChatResponse>) => {
    const { message } = req.body;
    const { reply }  = await this.chatService.sendMessage(message);
    res.status(HTTPStatusCodes.OK).json({ 
      reply
    });
  }
}