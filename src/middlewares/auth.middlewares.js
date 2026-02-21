const jwt=require('jsonwebtoken')

function extractToken(req){
    const cookieToken = req.cookies?.token;
    if (cookieToken) return cookieToken;

    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (!authHeader || typeof authHeader !== 'string') return null;

    const [scheme, token] = authHeader.split(' ');
    if (scheme === 'Bearer' && token) {
        return token;
    }
    return null;
}

async function authArtist(req,res,next){
    const token=extractToken(req);
    if(!token){
        return res.status(401).json({message:"unauthorised"})
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        if(decoded.role!=="artist"){
            return res.status(401).json({message:"you don't have access"})
        }
        req.user=decoded;
        next();
    }catch(err){
        return res.status(401).json({message:"unauthorised"})
    }
}

async function authUser(req,res,next){
    const token=extractToken(req);
    if(!token){
        return res.status(401).json({
            message:"unauthorised user"
        })
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        if(decoded.role!=="user" && decoded.role!=="artist"){
            return res.status(403).json({message:"you don't have access"})
        }
        req.user=decoded;
        next();
    }catch(err){
        return res.status(401).json({message:"unauthorised"})
    }
}
module.exports={authArtist,authUser}
