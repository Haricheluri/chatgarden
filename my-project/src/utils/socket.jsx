import { io } from "socket.io-client";
const socket = io("https://chatgarden-wfhz.onrender.com", {
    autoConnect: false,
    auth: {
        token: sessionStorage.getItem("token")
    }
});

export default socket;