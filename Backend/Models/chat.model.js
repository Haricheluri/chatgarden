import mongoose from 'mongoose';



const chatSchema=mongoose.Schema({
  
    participants:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }],
    isgroupchat:{
        type:String,
        default:false
    },
    groupName:{
        type:String,
        default:null
    },
    groupAdmin:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:null
    },
    latestmessage:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Message",
        default:null,
    }
},{timestamps:true})


const Chat=mongoose.model('Chat',chatSchema)

export default Chat;