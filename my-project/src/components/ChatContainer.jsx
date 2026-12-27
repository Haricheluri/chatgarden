import React, { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import ChatConversation from './chatConversation';
export default function ChatContainer({ showchat, setshowchat,onlineUsers  }) {


  return showchat?(
    <div className='flex flex-col justify-center items-center text-white w-full h-full border border-white/20 backdrop-blur-sm rounded-2xl md:mr-4 ml-3.5'>
       <ChatConversation chat={showchat} setshowchat={setshowchat} onlineUsers={onlineUsers}/>
    </div>

  ):(

    <>

    <div className='flex flex-col justify-center items-center text-white w-full h-full border border-white/20 backdrop-blur-sm rounded-2xl md:mr-4 ml-3.5'>
      <img src="/src/assets/icon.png" className='w-40 h-30'/>
      <p className='font-bold text-2xl'>Select a chat to <span className='text-purple-600'>start chatting</span></p>
      <p className='text-gray-400 text-xs'>Choose the conversation from list or start a new chat</p>
    </div>
    
    </>
  )
}
