import {connect} from "@/dbconfig/dbconfig";
import User from "@/models/userModel"
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import bcryptjs from "bcryptjs";

connect()

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const {username, email, password} = reqBody

        //check if user already exists
        const user = await User.findOne({email})
        if(user) {
            return NextResponse.json({error:"User already exists"}, {status: 400})
        } 

        //hash password
        const salt = await bcryptjs.genSalt(10)
        const hashPassword = await bcryptjs.hash(password, salt)

        const newUser = new User({
            username, 
            email,
            password: hashPassword
        })

        await newUser.save();


        return NextResponse.json({message: "User created successfully"}, {status:201})
    } catch (error: any) {
        return NextResponse.json({error:error.message}, {status:500})
    }
}