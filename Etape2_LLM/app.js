import { ChatOpenAI } from "@langchain/openai";
import {ChatPromptTemplate} from "@langchain/core/prompts";
import * as dotenv from "dotenv";

// Load environment variables from .env file
// dotenv.config();

// Initialize the OpenAI chat client
const chat = new ChatOpenAI({
    modelName: "gpt-6-luna"
});

const prompt = ChatPromptTemplate.fromMessages([
    ["system", "Always answer in rymes to user input."],
    ["user", "{input}"]
]);

// Create a chain
const chain = prompt.pipe(chat);

// Run the chain with user input
const response = await chain.invoke({ 
    input: "What is the color of the sky?" 
});
console.log(response);