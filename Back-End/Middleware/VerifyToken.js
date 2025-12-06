const jwt = require("jsonwebtoken")

const VerifyToken = (req,res,next)=>{
    const authHead = req.headers["authorization"]
    const token = authHead && authHead.spilt(" ")[1]
    if(!token){
        return res.status(401).json({
            message:'ไม่มี Token'
        })
    }
    try {
        const decode =  jwt.verify(token,process.env.TOKEN_KEY)
        req.user = decode
        req.token = token
        next()
    } catch (error) {
        return req.status(401).json({
            message:"Token หมดอายุ"
        })
    }
}

module.exports = {VerifyToken}