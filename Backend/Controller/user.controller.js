import User from '../Models/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
export async function RegisterUser(req,res){
    try{
         const {name,email,password}=req.body;
         // any field missing
         if (!name || !email || !password){
            return res.status(400).send("All fields are required")
         }
         // duplicate user
         const existinguser=await User.findOne({email});
         if(existinguser){
            return res.status(409).send("Email already exists")
         }
         const hashedpassword = await bcrypt.hash(password,10)
         await User.create({
            name:name,
            email:email,
            password:hashedpassword
         })

         res.status(201).send("User Created Sucessfully")
       }
     catch(err){
        console.log("Failed to Create User",err.message);
        res.status(500).send("Failed to Create User")
     }
    
}



export async function loginUser(req,res){

 try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).send("All fields are required")
        }
        const user= await User.findOne({email})
        if(!user){
            return res.status(401).send("Invalid mail create account")
        }

        const ismatch=await bcrypt.compare(password,user.password);
        if(!ismatch){
            return res.status(401).send("Invalid Pasword")
        }

        const token=jwt.sign({id:user._id},process.env.SECRET_KEY,{expiresIn:'1d'} )
         
        res.status(200).json({
            message:'Login Sucessful',token,user:{id:user._id,email:user.email,name:user.name}
        })


    }
    catch(err){
            console.log("Login Failed",err.message)
            res.status(500).send("Login Failed")
    }

}

export async function fetchUsers(req,res){
    try{
        const keyword=req.query.search?{
            $or:[
                {name:{$regex:req.query.search,$options:"i"}},
                {email:{$regex:req.query.search,$options:"i"}}
            ]
        }:{}
        const users=await User.find(keyword)
                        .find({_id:{$ne:req.user.id}});
        res.send(users)        
        
    }
    catch(err){
        console.log("cannot fetch users",err)
    }
}