import { envs } from "../../constants";
import { ChatResponse } from "../../types";

export class ChatService {

  sendMessage = async (message: string ): Promise<ChatResponse>  => {

    const body = {
      model: "gemma4:e4b",
      messages: [
        {
          role: "user",
          content: message,
        }
      ],
      stream: false,
    }

    const response = await fetch(`${envs.OLLAMA_BASE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if(!response.ok) {
      console.error("error sending message", response)
      return { reply: "No generated response" };
    }

    const data = await response.json();
    //console.log("response from ollama", data);

    return { reply: data.message.content }
  }

}