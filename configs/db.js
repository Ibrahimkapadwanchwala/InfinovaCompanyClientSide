const mongoose=require('mongoose')
const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected");
        
    } catch (error) {
            console.log("Error while connecting to the database",error);
            
    }
};
module.exports=connectDB