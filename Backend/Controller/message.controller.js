import Message from "../Models/message.model.js";
import Chat from "../Models/chat.model.js";


export async function sendMessage(req, res) {
    try {
        const { content, chatId } = req.body;

        if (!content || !chatId) {
            return res.status(400).json({
                message: "Content and chatId are required"
            });
        }

        const newMessage = await Message.create({
            sender: req.user.id,
            chat: chatId,
            content: content
        });

        await Chat.findByIdAndUpdate(chatId, {
            latestmessage: newMessage._id
        });

        const message = await Message.findById(newMessage._id)
            .populate("sender", "name email");

        // Emit real-time message
        const io = req.app.get("io");
        io.to(`chat:${chatId}`).emit("newMessage", message);

        res.status(201).json(message);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
}


export async function fetchmessages(req, res) {
    try {
        const messages = await Message.find({
            chat: req.params.chatid
        })
        .populate("sender", "name email")
        .sort({ createdAt: 1 });

        res.status(200).json(messages);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
}