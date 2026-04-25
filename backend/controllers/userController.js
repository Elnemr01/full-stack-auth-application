import User from "../schemas/userSchema.js";
import bcrypt from "bcryptjs";
import generateJWT from "../utils/generateJWT.js";


export let getAllUsers= async (req,res)=> {
    
    const allUsers = await User.find().select("name email");
    return res.status(200).json({status:"success",data:{users:allUsers}}); 
}

export let registerUser= async (req,res)=> {
    const {name,password,email}=req.body;

    // check if the email already exists
    const oldUser= await User.findOne({email});
    if(oldUser) {
        return res.status(400).json({status:"error",data:{message:"Email already exists"}})
    }

    const hashedPassword =await bcrypt.hash(password, 10);

    let newUser =new User ({
        name,
        email,
        password: hashedPassword,
    })

    let userToken= await generateJWT({
        email:newUser.email,
        id:newUser._id
    })

    newUser.token=userToken;


    await newUser.save();
    res.status(201).json({status:"success",data:{
        email:newUser.email,
        name: newUser.name,
        token:newUser.token,
    }});

}


export let loginUser= async (req,res)=> {
    const {password,email}=req.body;

    const user= await User.findOne({email});
    if(!user) {
        return res.status(400).json({status:"error",data:{message:"This Email doesn't exist"}})
    }

    const matchPassword = await bcrypt.compare(password,user.password);

    if(!matchPassword) {
        return res.status(400).json({status:"error",data:{message:"Incorrect password"}})
    }

    let token= await generateJWT({email,id:user._id});

    res.status(200).json({status:"success",data:{
        name:user.name,
        email:user.email
        ,token
    }});


}