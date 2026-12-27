import jwt from 'jsonwebtoken';
export async function authmiddleware(req,res,next){

   try{ 
            let token=req.headers.authorization
            if(!token){
                return res.status(401).send("Token Required")
            }
            const exacttoken=token.split(" ")[1]
            const decoded=jwt.verify(exacttoken,process.env.SECRET_KEY);
            req.user=decoded
            next();
   }
   catch(err){
     return res.status(401).send("Invalid or expired token");
   }


}