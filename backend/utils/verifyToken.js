import jwt from "jsonwebtoken";

let verifyToken = (req,res,next)=> {
    let header = req.headers["authorization"] || req.headers["Authorization"];
    let token=header?.split(" ")[1];

    if(!token) {
        return res.status(401).json({status:"fail",data:{message:"you are not authenticated"}})
    }



    try {
        let decodedToken= jwt.verify(token,process.env.SECRET_KEY);
        next();
    } catch (error) {
        return res.status(401).json({status:"fail",data:{message:"invalid token"}})
    }

}

export default verifyToken;