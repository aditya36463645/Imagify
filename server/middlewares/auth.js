import jwt from 'jsonwebtoken'

export const userAuth = async (req,res,next)=>{
    const {token} = req.headers;
    if(!token){
        return res.json({
            success:false,
            message:"Something went wrong ,Login Again"
        })
    }
    try {
        const tokenDecode = jwt.verify(token,process.env.JWT_SECRET);
        if(tokenDecode.id){
            req.body.userId = tokenDecode.id
        }else{
            return res.json({
                success:false,
                message:"Something went wrong ,Login Again"
            })
        }
        next();
    } catch (error) {
        return res.json({
            success:false,
            message:error.message
        })
    }
}