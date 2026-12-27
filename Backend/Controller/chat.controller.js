import Chat from '../Models/chat.model.js';
import User from '../Models/user.model.js';
import Message from '../Models/message.model.js';


export async function acesschat(req,res){
    try{
        const {userid}=req.body;
        if(!userid){
            res.status(400).send("userid required")
        }

        // if chat exists
        let chat =await Chat.findOne({
            isgroupchat:false,
            participants:{$all:[req.user.id,userid],
                $size:2
            }
        }).populate('participants',"-password")
          .populate('latestmessage')

       if (chat) {
            chat.updatedAt = new Date();
            await chat.save();

            return res.status(200).json(chat);
        }
        // if chat does not exist
        const newchat= await Chat.create({
            isgroupchat:false,
            participants:[req.user.id,userid]

        })

        const fullchat=await Chat.findById(newchat._id)
            .populate('participants',"-password")
            .populate("latestmessage")
        return res.status(200).json(fullchat);


    }
    catch(err){
        console.log(err)
    }
}


export async function fetchchats(req,res){
    try{
        const userid=req.user.id
        if(!userid){
           return res.send("Empty UserID")
        }
        const userchats=await Chat.find({
            participants:userid
        })
        .populate("participants","-password")
        .populate("groupAdmin")
        .populate("latestmessage")
        .sort({updatedAt:-1})
        
        
        return res.status(200).json(userchats)


    }
    catch(err){
        console.log(err)
        return res.status(500).send("Cannot fetch chats")
    }
}

export async function createGroupChat(req,res){
    try{
        const {groupname,participants}=req.body;
        if(!groupname){
            res.status(400).send("Group name is empty")
        }
        if(!participants || participants.length<2){
            return res.status(400).send("Atleast 2 users required to create a chat")
        }
        participants.push(req.user.id)
        const groupchat=await Chat.create({
            isgroupchat:true,
            groupName:groupname,
            participants:participants,
            groupAdmin:req.user.id
        })


        const fullgroupchat=await Chat.findById(groupchat._id)
                                        .populate("participants","-password")
                                        .populate("groupAdmin","-password")
                  
        return res.status(200).json(fullgroupchat)

    }
    catch(err){
        console.log(err)
        return res.status(500).send("Cannot create a group chat")
    }
}

export async function renameGroupChat(req,res){
   try{
     const {newname,chatid}=req.body;


    if(!chatid){
       return  res.status(400).send("ChatID missing")
    }
    if(!newname){
       return res.status(400).send("New group name is missing")
    }

    const fullchat=await Chat.findByIdAndUpdate(chatid,{groupName:newname},{returnDocument:true,runValidators:true});

    if (!fullchat){
       return res.status(404).send("chat not found")
    }
    return res.status(200).json(fullchat);
   }
   catch(err){
    console.log(err)
    return res.status(500).send("cannot rename group chat")
   }
}


export async function addToGroup(req,res){
    try{
        const {participantId,chatid}=req.body
        const fullchat=await Chat.findById(chatid)
        if(!fullchat){
            return res.status(404).send("Cannot find chat")
        }
        const adminId=fullchat.groupAdmin

        if(adminId.toString() !==req.user.id.toString()){
            return res.status(403).send("You are not admin")
        }
        fullchat.participants.push(participantId);
        await fullchat.save();
        return res.status(200).send("added to group sucessfully")
    
    }
    catch(err){
        console.log(err);
        return res.status(500).send("cannot add to group")
    }
}

export async function removeFromGroup(req,res){
    try{
        const {participantId,chatid}=req.body;

        const fullchat= await Chat.findById(chatid)
        if(!fullchat){
            return res.status(404).send("Cannot find chat")
        }
        const adminId=fullchat.groupAdmin

        if(adminId.toString()!==req.user.id.toString()){
            return res.status(403).send("You are not admin")
        }
        fullchat.participants=fullchat.participants.filter((id)=> id.toString()!==participantId.toString())
        await fullchat.save();
         return res.status(200).send("Removed from group sucessfully")
        
    }
    catch(err){
        console.log(err);
        return res.status(500).send("cannot remove from group")
    }
}