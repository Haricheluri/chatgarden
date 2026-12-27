import React from 'react'
import { MessageCircle } from 'lucide-react'
import { useApi } from '../utils/api'



export default function UserItem(props) {

  const api=useApi();

  async function createChat(){
    try{
        const response=await api.post("/acesschat",{userid: props.id})
        props.setActiveTab("chats");
        await props.handleChatTab();
    }
    catch(err){
      console.log(err)
    }
  }
  return (
    
      <div onClick={createChat} className="flex justify-between items-center w-full mt-2 p-3 rounded-xl border border-white/10 bg-slate-900/60 hover:bg-purple-950/30 hover:border-purple-500/30 transition-all duration-200 cursor-pointer">

          {/* user details */}
          <div className="flex items-center gap-3 min-w-0">

            <div className="w-10 h-10 shrink-0 rounded-full flex justify-center items-center bg-linear-to-br from-purple-500 to-indigo-700 border border-purple-400/30 shadow-md shadow-purple-950/40">
              <span className="text-white font-semibold text-sm">{props.name[0].toUpperCase()}</span>
            </div>

            <div className="flex flex-col min-w-0 gap-1">
              <h1 className="text-sm font-semibold text-slate-100 truncate">
                {props.name}
              </h1>
              <p className="text-xs text-slate-400 truncate">
                Online
              </p>
            </div>

          </div>

          {/* chat icon */}
          <div className="flex flex-col items-end gap-2 shrink-0 ml-2">
                 <MessageCircle/>
          </div>

      </div>
  )
}
