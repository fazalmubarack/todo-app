const express=require("express")
const mongoose=require("mongoose")
const dotenv=require("dotenv").config()
const cors=require("cors")
const routes=require("./routes")

const app=express()

app.use(express.json())
app.use(cors())
app.use("/",routes)
const port=process.env.PORT
mongoose.connect(process.env.DB_URL)
.then(()=>{
    console.log("DataBase connected sucessfull");
    
})
.catch(()=>{
    console.log(error);
    
})
app.listen(port,()=>{
    console.log(`server is running on ${port}`);
    
})