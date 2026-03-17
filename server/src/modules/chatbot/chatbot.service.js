import { log } from "node:console";

export const getChatResponse = async (userQuery) => {

    const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4.1-mini",
            input: userQuery
        })

        
    });

    const data = await response.json();

    console.log("data :", data);

    return data.output?.[0]?.content?.[0]?.text || "No response";
};