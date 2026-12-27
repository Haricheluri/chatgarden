import { useState, useEffect } from "react";
import LeftSideBar from "./LeftSideBar";
import ChatContainer from "./ChatContainer";
import socket from "../utils/socket";

function Chat() {

    const [onlineUsers, setOnlineUsers] = useState([]);
    const [showchat, setshowchat] = useState(null);

    useEffect(() => {

        // Set the latest login token
        socket.auth = {
            token: sessionStorage.getItem("token")
        };

        const handleConnect = () => {
            console.log("Socket connected:", socket.id);
        };

        const handleOnlineUsers = (users) => {
            setOnlineUsers(users.map(String));
        };

        const handleDisconnect = () => {
            console.log("Socket disconnected");
            setOnlineUsers([]);
        };

        const handleConnectError = (err) => {
            console.log("Socket error:", err.message);
        };

        // Register listeners first
        socket.on("connect", handleConnect);
        socket.on("onlineUsers", handleOnlineUsers);
        socket.on("disconnect", handleDisconnect);
        socket.on("connect_error", handleConnectError);

        // Connect after registering listeners
        socket.connect();

        return () => {
            socket.off("connect", handleConnect);
            socket.off("onlineUsers", handleOnlineUsers);
            socket.off("disconnect", handleDisconnect);
            socket.off("connect_error", handleConnectError);

            socket.disconnect();
        };

    }, []);

    return (
        <div className="flex w-full h-screen bg-[url('/src/assets/bg-chat.png')] bg-cover bg-no-repeat">

            {/* Left Sidebar */}
            <div className={`
                w-full md:w-[35%] lg:w-[30%]
                md:my-4 md:ml-4
                ${showchat ? "hidden md:block" : "block"}
            `}>
                <LeftSideBar setshowchat={setshowchat} />
            </div>

            {/* Chat Container */}
            <div className={`
                flex-1 min-w-0
                md:my-4 md:mr-4
                ${showchat ? "flex" : "hidden md:flex"}
            `}>
                <ChatContainer
                    showchat={showchat}
                    setshowchat={setshowchat}
                    onlineUsers={onlineUsers}
                />
            </div>

        </div>
    );
}

export default Chat;