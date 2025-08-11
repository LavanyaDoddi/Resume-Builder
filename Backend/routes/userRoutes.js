import express from 'express'
import { registeredUser, getUserProfile, loginUser } from '../controllers/userController.js'
import { protect } from '../middleware/authMiddleware.js'

const userRouter = express.Router()


userRouter.post('/register', registeredUser)
userRouter.post('/login', loginUser)


//protected route will required

userRouter.get('/profile', protect, getUserProfile)

export default userRouter