const app=require('./app');
const dotenv=require('dotenv');
const connectDB=require('./configs/db')
dotenv.config();
connectDB();
const PORT=process.env.PORT||5000;
app.listen(PORT,()=>{
    console.log(`Server listenig on port ${PORT}`);
    
});