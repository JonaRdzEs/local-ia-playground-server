import "dotenv/config";

export const envs = {
  PORT: process.env.PORT || 3000,
  OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL
}