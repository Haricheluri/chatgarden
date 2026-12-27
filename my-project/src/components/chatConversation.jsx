
import React, { useState, useEffect, useRef } from 'react';
import {
    ArrowLeft,
    Send,
    Paperclip,
    Smile,
    Settings
} from 'lucide-react';

import { useApi } from '../utils/api';
import GroupSettings from './GroupSettings';
import socket from '../utils/socket';

export default function ChatConversation({
    chat,
    setshowchat,
    onlineUsers
}) {

    const loggeduser = JSON.parse(
        sessionStorage.getItem("user") || "null"
    );

    const API = useApi();

    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [showGroupSettings, setShowGroupSettings] = useState(false);
    const [isTyping, setIsTyping] = useState(false);

    const typingTimeout = useRef(null);

    const currentUserId = loggeduser?.id || loggeduser?._id;

    const isGroup =
        chat?.isgroupchat === true ||
        chat?.isgroupchat === "true";

    const adminId = chat?.groupAdmin?._id || chat?.groupAdmin;

    const isAdmin =
        String(adminId) === String(currentUserId);

    const chatName = isGroup
        ? chat?.groupName
        : chat?.participants?.find(
            (user) => String(user._id) !== String(currentUserId)
        )?.name;

    // Check if the other user is online
    const otherUser = chat?.participants?.find(
        (user) => String(user._id) !== String(currentUserId)
    );

    const isOnline = onlineUsers?.includes(
        String(otherUser?._id)
    );

    // Fetch Messages and Listen for Real-Time Messages
    useEffect(() => {

        if (!chat?._id) return;

        setMessages([]);
        setIsTyping(false);

        socket.emit("joinChat", chat._id);

        const fetchMessages = async () => {
            try {
                const res = await API.get(`/message/${chat._id}`);
                setMessages(res.data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchMessages();

        // Receive new messages
        const handleNewMessage = (newMessage) => {

            setMessages((prev) => {

                const alreadyExists = prev.some(
                    (msg) => msg._id === newMessage._id
                );

                if (alreadyExists) return prev;

                return [...prev, newMessage];
            });

        };

        // Receive typing event
        const handleTyping = (data) => {

            if (
                String(data.chatId) === String(chat._id) &&
                String(data.userId) !== String(currentUserId)
            ) {
                setIsTyping(true);
            }

        };

        // Receive stop typing event
        const handleStopTyping = (data) => {

            if (
                String(data.chatId) === String(chat._id) &&
                String(data.userId) !== String(currentUserId)
            ) {
                setIsTyping(false);
            }

        };

        socket.on("newMessage", handleNewMessage);
        socket.on("typing", handleTyping);
        socket.on("stopTyping", handleStopTyping);

        return () => {

            socket.off("newMessage", handleNewMessage);
            socket.off("typing", handleTyping);
            socket.off("stopTyping", handleStopTyping);

            clearTimeout(typingTimeout.current);

        };

    }, [chat?._id]);

    // Handle Typing
    const handleTypingChange = (e) => {

        const value = e.target.value;

        setMessage(value);

        if (!chat?._id) return;

        if (value.trim()) {

            socket.emit("typing", chat._id);

            clearTimeout(typingTimeout.current);

            typingTimeout.current = setTimeout(() => {
                socket.emit("stopTyping", chat._id);
            }, 1000);

        } else {

            clearTimeout(typingTimeout.current);
            socket.emit("stopTyping", chat._id);

        }

    };

    // Send Message
    const handleSendMessage = async () => {

        if (!message.trim()) return;

        clearTimeout(typingTimeout.current);
        socket.emit("stopTyping", chat._id);

        try {
            const res = await API.post("/message", {
                chatId: chat._id,
                content: message.trim()
            });

            setMessages((prev) => {

                const alreadyExists = prev.some(
                    (msg) => msg._id === res.data._id
                );

                if (alreadyExists) return prev;

                return [...prev, res.data];
            });

            setMessage("");

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="flex flex-col flex-1 w-full h-full min-w-0 overflow-hidden">

            {/* Header */}
            <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-3
                border-b border-white/10 bg-slate-900/50 shrink-0">

                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">

                    <button
                        type="button"
                        onClick={() => setshowchat(null)}
                        className="md:hidden p-2 rounded-full hover:bg-white/10 shrink-0"
                        aria-label="Back to chats"
                    >
                        <ArrowLeft size={21} />
                    </button>

                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-purple-600
                        flex items-center justify-center font-semibold text-base sm:text-lg shrink-0">

                        {chatName?.charAt(0)?.toUpperCase() || "U"}

                    </div>

                    <div className="min-w-0">

                        <h1 className="font-semibold text-sm sm:text-base truncate">
                            {chatName || "Chat"}
                        </h1>

                        {/* Typing Indicator */}
                        {isTyping ? (
                            <p className="text-xs mt-1 text-purple-400">
                                Typing...
                            </p>
                        ) : isGroup ? (
                            <p className="text-xs mt-0.5 text-purple-400">
                                Group conversation
                            </p>
                        ) : (
                            <div className="flex items-center gap-1.5 mt-1">

                                <span className={`w-2 h-2 rounded-full ${
                                    isOnline ? "bg-green-500" : "bg-gray-500"
                                }`}></span>

                                <p className={`text-xs ${
                                    isOnline ? "text-green-400" : "text-gray-400"
                                }`}>
                                    {isOnline ? "Online" : "Offline"}
                                </p>

                            </div>
                        )}

                    </div>

                </div>

                {/* Group Settings - Admin Only */}
                {isGroup && isAdmin && (
                    <button
                        type="button"
                        onClick={() => setShowGroupSettings(true)}
                        className="p-2 sm:p-2.5 rounded-full hover:bg-white/10
                            text-gray-400 hover:text-purple-400 shrink-0 transition"
                        aria-label="Group settings"
                        title="Group settings"
                    >
                        <Settings size={21} />
                    </button>
                )}

            </div>

            {/* Messages */}
            <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-4 py-4 sm:py-5
                flex flex-col gap-3.5 sm:gap-4">

                <div className="flex justify-center">
                    <span className="text-xs text-gray-400 bg-slate-800/70
                        px-4 py-1.5 rounded-full">
                        Today
                    </span>
                </div>

                {messages.map((msg) => {

                    const isMe =
                        String(msg.sender?._id || msg.sender) ===
                        String(currentUserId);

                    return (
                        <div
                            key={msg._id}
                            className={`flex w-full ${
                                isMe ? "justify-end" : "justify-start"
                            }`}
                        >

                            <div className={`max-w-[85%] sm:max-w-[65%] px-3.5 sm:px-4 py-2.5
                                rounded-2xl ${
                                isMe
                                    ? "bg-purple-600 rounded-br-sm"
                                    : "bg-slate-800 border border-white/5 rounded-bl-sm"
                            }`}>

                                <p className="text-sm leading-6 break-words">
                                    {msg.content}
                                </p>

                                <p className={`text-[10px] text-right mt-1 ${
                                    isMe ? "text-purple-200" : "text-gray-400"
                                }`}>
                                    {msg.createdAt
                                        ? new Date(msg.createdAt).toLocaleTimeString([], {
                                            hour: "2-digit",
                                            minute: "2-digit"
                                        })
                                        : ""}
                                </p>

                            </div>

                        </div>
                    );
                })}

            </div>

            {/* Message Input */}
            <div className="px-2.5 sm:px-4 py-2.5 sm:py-3 border-t border-white/10
                bg-slate-900/50 shrink-0">

                <div className="flex items-center gap-1.5 sm:gap-2">

                    <button
                        type="button"
                        className="p-2 text-gray-400 hover:text-white
                            hover:bg-white/10 rounded-full shrink-0"
                        aria-label="Attach file"
                    >
                        <Paperclip size={20} />
                    </button>

                    <div className="flex-1 flex items-center bg-slate-800
                        border border-white/10 rounded-full px-3.5 sm:px-4 py-2 min-w-0">

                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={message}
                            onChange={handleTypingChange}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSendMessage();
                                }
                            }}
                            className="flex-1 bg-transparent outline-none text-sm
                                text-white placeholder-gray-400 min-w-0"
                        />

                        <Smile
                            size={20}
                            className="text-gray-400 cursor-pointer shrink-0 ml-2"
                        />

                    </div>

                    <button
                        type="button"
                        onClick={handleSendMessage}
                        className="p-2.5 sm:p-3 bg-purple-600 hover:bg-purple-700
                            rounded-full shrink-0 transition"
                        aria-label="Send message"
                    >
                        <Send size={18} />
                    </button>

                </div>

            </div>

            {/* Group Settings Modal */}
            {showGroupSettings && (
                <GroupSettings
                    chat={chat}
                    onClose={() => setShowGroupSettings(false)}
                    onUpdated={(updatedChat) => setshowchat(updatedChat)}
                />
            )}

        </div>
    );
}
