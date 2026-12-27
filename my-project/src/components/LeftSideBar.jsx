import React from 'react'
import { MessageCircle,Search,PlusSquare, Settings, MessageSquare, UsersRound } from 'lucide-react'
import ChatItem from './ChatItem'
import { useContext } from 'react'

import { useState } from 'react'
import { useApi } from '../utils/api'
import UserItem from './UserItem.jsx'
import { useEffect } from 'react'
import CreateGroup from './CreateGroup.jsx'


export default function LeftSideBar({setshowchat}) {

  const api=  useApi();


  const [activeTab,setActiveTab]=useState("chats");
  const [allUsers,setAllUsers]=useState([]);
  const [chatusers,setChatUsers]=useState([]);
  const [search,setSearch]=useState("");
  const [showCreateGroup,setshowCreateGroup]=useState(false);
  const user = JSON.parse(sessionStorage.getItem("user") || "null");

// to loads userchats when initial rendering
useEffect(()=>{
      handleChatTab();
      handleUserTab();

},[showCreateGroup])



  async function handleChatTab(){
      try{
            const response=await api.get("/fetchchats")
            setChatUsers(response.data)
            // console.log(response.data)
      }
      catch(err){
            console.log(err)
      }

      
  }



  async function handleUserTab(){
      try{
          
            const response=await api.get("/users")
            setAllUsers(response.data)
            // console.log(response)
      }
      catch(err){
            console.log(err)
      }
  }
const filteredchats = chatusers.filter((chat) => {

    const isGroup =
        chat.isgroupchat === true ||
        chat.isgroupchat === "true";

    const chatname = isGroup
        ? chat.groupName
        : chat.participants?.find(
            (person) => String(person._id) !== String(user?.id)
        )?.name;

    return (chatname || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase());
});
const filteredusers = allUsers.filter((u) =>
    (u.name || "").toLowerCase().includes(search.trim().toLowerCase())
);

  return (
      <>
            <div className='flex flex-col min-h-0 overflow-hidden border border-white/20 w-full h-full backdrop-blur-lg md:backdrop-blur-3xl md:ml-4 rounded-2xl text-white'>

                  {/* logo sidebar */}

                        <div className='flex justify-around items-center  gap-3'>
                              <div className='flex items-center justify-center '>
                                    <MessageCircle size={30}/>
                                    <div className='flex flex-col justify-center items-center p-3'>
                                          <h1 className='text-2xl font-bold'> Chat<span className='text-purple-600'>Garden</span></h1>
                                          <h6 className='text-xs'>connect . chat . share</h6>
                                    </div>
                              </div>
                              <PlusSquare size={30}  onClick={() => setshowCreateGroup(true)}/>
                              {showCreateGroup && <CreateGroup users={allUsers} setshowCreateGroup={setshowCreateGroup}/>}
                                
                        </div>
                     

                  {/* navigation */}
                 <div className='flex items-center gap-2 border border-white/20 p-1 rounded-2xl mt-3'>

                        <button onClick={()=>{
                              setActiveTab('chats');
                              handleChatTab();
                              }} 
                              className={`flex flex-1 gap-2 py-2 items-center justify-center rounded-xl ${activeTab === "chats" ? "bg-purple-600 text-white" : "text-gray-400"}`}>

                              <MessageSquare size={18}/>
                              <span>Chats</span>
                        </button>

                        <button
                              onClick={() => {
                              setActiveTab("users");
                              handleUserTab();
                              }}
                              className={`flex flex-1 gap-2 py-2 items-center justify-center rounded-xl ${activeTab === "users" ? "bg-purple-600 text-white" : "text-gray-400"}`}
                              >
                              <UsersRound size={18}/>
                              <span>Users</span>
                        </button>

                  </div>

                  {/* search box */}
                        <div className='flex items-center justify-center border border-white/20 rounded-2xl gap-2 mt-3 px-3 py-2 focus-within:border-purple-600  mx-1'>
                              <Search size={22} className='text-gray-400' />
                              <input className="flex-1 outline-none " type="text" name="name"  placeholder={activeTab==="chats"?"search chats...":"search users..."} value={search} onChange={(e)=>setSearch(e.target.value)}/>
                        </div>
           
            
                  {/* people chats*/}

                        <div className='flex-1 w-full min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent scrollbar-thumb-rounded-full scrollbar-track-rounded-full mt-3 px-1'>
                                    {activeTab === "chats" ? (
                                          
                                         filteredchats.map((chat)=>
                                          (<ChatItem 
                                                key={chat._id} 
                                                participants={chat.participants}
                                                chat={chat}
                                                setshowchat={setshowchat} 
                                                groupname={chat.groupName} 
                                                isgroup={chat.isgroupchat} 
                                                admin={chat.groupAdmin} 
                                                msg={chat.latestmessage}/>) )) : (
                                          filteredusers.map((user) => (
                                                <UserItem key={user._id} id={user._id} name={user.name} setActiveTab={setActiveTab}  handleChatTab={handleChatTab}/>
                                          ))
                                          )}
                         </div>

                        

                  {/* Avatar and user details */}
                  <hr></hr>
                   <div className='flex justify-between items-center p-6'>
                        <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-10 h-10 shrink-0 rounded-full flex justify-center items-center bg-linear-to-br from-purple-500 to-indigo-700 border border-purple-400/30 shadow-md shadow-purple-950/40">
                                          <span className="text-white font-semibold text-sm">H</span>
                                    </div>

                                    <div className="flex flex-col min-w-0 gap-1">
                                          <h1 className="text-sm font-semibold text-slate-100 truncate">
                                                {user.name}
                                          </h1>
                                          <p className="text-xs text-slate-400 truncate">
                                                online
                                          </p>
                                    </div>
                        </div>
                        {/* <Settings/> */}
                           <button
                              onClick={() => {
                                         sessionStorage.clear();
                                         window.location.replace("/");
                                     }}
                              className=" px-5 py-2 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 font-medium text-sm  hover:bg-red-500/15 hover:border-red-500/40 hover:text-red-300 hover:shadow-md hover:shadow-red-950/30 active:scale-95 transition-all duration-200">
                             Logout
                        </button>
                  </div>
            </div>
     </>   
  )
}
