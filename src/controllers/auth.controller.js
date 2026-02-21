require("dotenv").config();
const jwt = require("jsonwebtoken");
const bcrypt=require('bcrypt')
const userModel = require("../models/user.models.js");

async function registerUser(req, res) {
    const { username, password, email, role = "user" } = req.body;

    const isAllReadyExist = await userModel.findOne({
        $or: [{ email }, { username }]
    });

    if (isAllReadyExist) {
        return res.status(409).json({
            message: "user already exist"
        });
    }
    const hash=await bcrypt.hash(password,10);
    const user = await userModel.create({
        username,
        email,
        password:hash,
        role
    });

    const token = jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    });

    return res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        },
        token
    });
}

async function loginUser(req,res){
    const {username,email,password}=req.body;

    const user=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(!user){
        return res.status(401).json({
            message:"Invalid Credentials"
        })
    }
    const isPasswordValid=await bcrypt.compare(password,user.password)
    if(!isPasswordValid){
        return res.status(401).json({message:"invalid credentials"})
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role,
    },process.env.JWT_SECRET,{ expiresIn: "1d" })

    res.cookie("token",token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    })

    return res.status(200).json({
        message:"user logged Successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role,
        },
        token
    })
}

module.exports = { registerUser,loginUser };
