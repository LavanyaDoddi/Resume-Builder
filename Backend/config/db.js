import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://lavanyadoddi2:Vilas%4030@cluster0.pqlpzec.mongodb.net/RESUME')
        .then(() => console.log('DB connected'))
}