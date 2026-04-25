import jwt from "jsonwebtoken";

let generateJWT=async (payload)=> {
    let token = await jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:"1w"});
    return token;
}


export default generateJWT;