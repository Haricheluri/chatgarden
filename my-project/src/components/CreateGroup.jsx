import {  UsersRound,X } from "lucide-react";
import { useState } from "react";
import { useApi } from '../utils/api'

function CreateGroup(props){

    const api=useApi();

    const loggeduser=JSON.parse(sessionStorage.getItem("user") || "null");
    const [search,setSearch]=useState("");
    const [particpants,setParticipants]=useState({});
    const [groupname,setGroupname]=useState("");

    const participantIds = Object.keys(particpants);
   
    const filteredusers=props.users.filter((u)=>u.name.toLowerCase().includes(search.toLowerCase()))

    function addparticipant(userid,name){
       setParticipants(prev=>{
        if(prev[userid]){
            return prev
        }
        return{...prev,
             [userid]:name}

       })
        console.log(particpants)
    }
    function removeparticipant(id,name){
      setParticipants(prev=>{
        const updated={...prev}
        delete updated[id]
        return updated

      })
    }

    async function createGroup(groupname,participantIds){
        try{
            const data={groupname:groupname,participants:participantIds}
            const response=await api.post('/createGroupChat',data)
            alert("Group created successfully!");
            // console.log(response)
            props.setshowCreateGroup(false)
        }
        catch(err){
           alert(err.response?.data || "Failed to create group");
          console.log(err);
        }

    }

    return (
            <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-lg p-4">

                <div className="w-full max-w-md max-h-[85vh] flex flex-col gap-5 p-6 rounded-2xl border border-white/20 bg-slate-950/90 shadow-xl">

                    {/* Header */}
                    <div className="flex items-center justify-around gap-3">
                        <div className="w-14 h-14 flex shrink-0 justify-center items-center bg-purple-500/20 border border-purple-400/30 rounded-full shadow-md shadow-purple-950/40">
                            <UsersRound size={24} className="text-purple-300"/>
                        </div>

                        <h1 className="text-xl font-bold text-white">
                            Create Group
                        </h1>

                        <span onClick={()=>{props.setshowCreateGroup(false)}}>< X /></span>
                    </div>

                    {/* Group Name */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-300">
                            Group Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter group name..."
                            value={groupname}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 outline-none text-white placeholder-gray-500 focus:border-purple-500"
                            onChange={(e)=>{setGroupname(e.target.value)}}
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="search users..."
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 outline-none text-white placeholder-gray-500 focus:border-purple-500"
                            value={search}
                            onChange={(e)=>setSearch(e.target.value)}
                        />
                    </div>

                    {/* ui for small rounded users after added  */}
                    <div className="flex flex-wrap gap-2">
                        {Object.entries(particpants).map(([id, name]) => (
                            <div
                                key={id}
                                className="flex items-center gap-2 px-3 py-2 shrink-0 bg-purple-500/20 border border-purple-400/30 rounded-full shadow-md shadow-purple-950/40"
                            >
                                <span className="text-purple-300 text-sm max-w-30 truncate">
                                    {name}
                                </span>
                                <X size={16}  onClick={()=>{removeparticipant(id,name)}} className="text-purple-300 shrink-0 cursor-pointer"/>
                            </div>
                        ))}
                    </div>

                    {/* users display */}
                    <div className="flex-1  min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent scrollbar-thumb-rounded-full scrollbar-track-rounded-full mt-3 px-1">
                        {filteredusers.map((user)=>(
                            <div key={user._id} onClick={()=>{addparticipant(user._id,user.name)}} className="w-full mt-2 p-3 rounded-xl border border-white/10 bg-slate-900/60 hover:bg-purple-950/30 hover:border-purple-500/30 transition-all duration-200 cursor-pointer">
                                <h1 className="text-sm font-semibold text-slate-100 truncate">{user.name}</h1>
                            </div>))}
                    </div>

                    {/* create group button */}
                    <div className="flex flex-wrap justify-center items-center border rounded-2xl py-2 px-1">
                        <UsersRound/>
                        <button onClick={()=>{createGroup(groupname,participantIds)}} className="font-semibold text-base shadow-lg ">Create Group</button>

                    </div>
                  

                </div>
            </div>
    )
}

export default CreateGroup;

