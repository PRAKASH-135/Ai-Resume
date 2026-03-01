const express = require('express');
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(express.json());



//auth routes
app.use("/api/auth",authRoutes);




app.get("/",(req,res)=>
{
    res.send("hello world");
})




module.exports = app;