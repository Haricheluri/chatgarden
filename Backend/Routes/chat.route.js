import { authmiddleware } from "../middleware/authmiddleware.js";
import { acesschat, addToGroup, createGroupChat, fetchchats, renameGroupChat } from "../Controller/chat.controller.js";

export function chatRoute(app){
  app.post("/api/acesschat",authmiddleware,acesschat)
  app.get("/api/fetchchats",authmiddleware,fetchchats)
  app.post("/api/createGroupChat",authmiddleware,createGroupChat)
  app.put("/api/renameGroupChat",authmiddleware,renameGroupChat)
  app.put("/api/addToGroup",authmiddleware,addToGroup)
}