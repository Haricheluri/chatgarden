
import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./Config/db.js";
import { userRoute } from "./Routes/user.routes.js";
import { chatRoute } from "./Routes/chat.route.js";
import cors from "cors";
import { messageRoute } from "./Routes/message.routes.js";
import { createServer } from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://chatgarden-two.vercel.app"
];

// Express CORS
app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Create HTTP server
const server = createServer(app);

// Create Socket.IO server
const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST", "PUT"],
        credentials: true
    }
});

// Make Socket.IO available in controllers
app.set("io", io);

connectDB();

userRoute(app);
chatRoute(app);
messageRoute(app);

// Socket authentication
io.use((socket, next) => {
    try {
        const token = socket.handshake.auth.token;

        const decoded = jwt.verify(
            token,
            process.env.SECRET_KEY
        );

        socket.userId = decoded.id;

        next();

    } catch (err) {
        next(new Error("Invalid or expired token"));
    }
});

const onlineUsers = new Map();

// Socket connection
io.on("connection", (socket) => {

    const userId = socket.userId;

    if (!onlineUsers.has(userId)) {
        onlineUsers.set(userId, new Set());
    }

    onlineUsers.get(userId).add(socket.id);

    console.log("Online Users:", [...onlineUsers.keys()]);

    io.emit("onlineUsers", [...onlineUsers.keys()]);

    socket.on("joinChat", (chatId) => {
        socket.join(`chat:${chatId}`);
        console.log("User joined chat:", chatId);
    });

    socket.on("typing", (chatId) => {
        socket.to(`chat:${chatId}`).emit("typing", {
            chatId,
            userId: socket.userId
        });
    });

    socket.on("stopTyping", (chatId) => {
        socket.to(`chat:${chatId}`).emit("stopTyping", {
            chatId,
            userId: socket.userId
        });
    });

    socket.on("disconnect", () => {

        const userSockets = onlineUsers.get(userId);

        if (userSockets) {
            userSockets.delete(socket.id);

            if (userSockets.size === 0) {
                onlineUsers.delete(userId);
            }
        }

        console.log("Online Users:", [...onlineUsers.keys()]);

        io.emit("onlineUsers", [...onlineUsers.keys()]);
    });

});

// Start server
server.listen(process.env.PORT || 5000, () => {
    console.log("Server Started", process.env.PORT || 5000);
});
