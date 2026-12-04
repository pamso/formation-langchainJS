import { ChatOpenAI } from "@langchain/openai";
import {ChatPromptTemplate} from "@langchain/core/prompts";
import * as dotenv from "dotenv";
import {StringOutputParser, CommaSeparatedListOutputParser} from "@langchain/core/output_parsers";
import {StructuredOutputParser} from "@langchain/core/output_parsers";
import {z} from "zod";

// Load environment variables from .env file
// dotenv.config();

// Initialize the OpenAI chat client
const chat = new ChatOpenAI({
    modelName: "gpt-6-luna"
});

// Function to demonstrate usage of StringOutputParser
async function useStringOutputParser() {
    const prompt = ChatPromptTemplate.fromMessages([
        ["system", "Always answer in rymes to user input."],
        ["user", "{input}"]
    ]);

    const outputParser = new StringOutputParser();

    const chain = prompt.pipe(chat).pipe(outputParser);

    const response = await chain.invoke({ 
        input: "What is the color of the sky?" 
    });

    console.log(response);
}

async function useListOutputParser() {
    const prompt = ChatPromptTemplate.fromTemplate(
        "List 5 objects with the following color: {color}");

    const outputParser = new CommaSeparatedListOutputParser();

    const chain = prompt.pipe(chat).pipe(outputParser);

    const response = await chain.invoke({ 
        color: "blue"
    });

    console.log(response);
}

async function useStructuredOutputParser() {
    const prompt = ChatPromptTemplate.fromTemplate(
        "Give me the state of the light following input. Formating instructions: {format} input: {input}"
    );

    // const outputParser = StructuredOutputParser.fromNamesAndDescriptions({
    //     name: "Light name",
    //     state: "Light state",
    //     color: "Light color",
    //     brightness: "Light brightness"
    // });

    // Version Zod
    const outputParser = StructuredOutputParser.fromZodSchema(
        z.object({
            name: z.string().describe("Light name"),
            state: z.string().describe("Light state"),
            color: z.string().describe("Light color"),
            brightness: z.string().describe("Light brightness")
        })
    );

    const chain = prompt.pipe(chat).pipe(outputParser);

    try {
        const response = await chain.invoke({ 
            format: outputParser.getFormatInstructions(),
            input: "The light LightOne is turned on, the color is red and brightness is 80%"
        });
        return response;
    } 
    catch (error) {
        console.error(error);
    }
}


// Call the function to demonstrate usage
// useStringOutputParser();
// useListOutputParser();
console.log(await useStructuredOutputParser());

// console.log(response); // This line should be removed because 'response' is not in this scope.