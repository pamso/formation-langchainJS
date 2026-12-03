import { ChatOpenAI } from "@langchain/openai";
import * as dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// Initialize the OpenAI chat client
const chat = new ChatOpenAI({
    modelName: "gpt-6-luna"
});

// Call the model to generate a response
const response = await chat.stream("Hello, how are you?");

for await (const message of response) {
    console.log(message?.content);
}   