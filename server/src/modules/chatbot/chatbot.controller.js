import { getChatResponse } from "./chatbot.service.js";

export const handleChat = async (req, res) => {
    try {
        const userQuery = req.body.message;

        if (!userQuery) {
            return res.status(400).json({
                status: 400,
                message: "Message is required"
            });
        }

        const reply = await getChatResponse(userQuery);

        res.status(200).json({
            status: 200,
            reply
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 500,
            message: "Something went wrong"
        });
    }
};