import User from '../models/userModel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { sendWelcomeEmail } from './email/emailHandler.js'
import "dotenv/config"



const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}



export const registeredUser = async (req, res) => {

    try {


        // user checking
        const { name, email, password } = req.body

        const userExist = await User.findOne({ email })

        if (userExist) {
            return res.status(400).json({ message: ' user already exists' })
        }

        if (password.length < 8) {
            return res.status(400).json({ message: ' Password must be atleast 8 characters' })

        }


        //hashing password

        const salt = await bcrypt.genSalt(10)
        const hasedPassword = await bcrypt.hash(password, salt)


        //create user

        const user = await User.create({
            name,
            email,
            password: hasedPassword
        })

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        })


        //todo : send email

        try {
            await sendWelcomeEmail(email, name, process.env.CLIENT_URL)
        } catch (error) {
            console.error("failed to send email")
        }


    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message
        })
    }


}



//Login function

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(500).json({ message: "Invalid Email or password" })
        }

        //comapre password
        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(500).json({ message: "Invalid Email or password" })
        }

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        })


    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message
        })
    }
}



// get user profile function

export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password")

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        res.json(user)

    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message
        })
    }
}