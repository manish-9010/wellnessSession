const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const dotenv=require("dotenv");

dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());

const authRoutes=require("./routes/authRoutes");
const sessionRoutes=require("./routes/sessionRoutes");

app.use("/api/auth",authRoutes);
app.use("/api/sessions",sessionRoutes);

const PORT=process.env.PORT ||8000;

mongoose.connect(process.env.MONGO_URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true
}).then(()=>{
    console.log("MongoDB connected");
    app.listen(PORT,()=>{
        console.log(`server is listening on ${PORT}`);
    });
}).catch(err=>console.log(err));