import { authmiddleware } from "../middleware/authmiddleware.js";
import { fetchmessages, sendMessage } from "../Controller/message.controller.js";
export function messageRoute(app){
    app.post("/api/message",authmiddleware,sendMessage)
    app.get("/api/message/:chatid",authmiddleware,fetchmessages)
}