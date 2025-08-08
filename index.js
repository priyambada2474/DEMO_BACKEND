const express = require("express");
require("dotenv").config();

const app = express();

app.get("/",(req,res)=>{
     res.send("HII from server HOME PAGE");
})

app.get("/login",(req,res)=>{
    res.send('<h1>HELLo you are welcome to the login page<h1>');
})

app.get("/twitter",(req,res)=>{
    res.send("Priyambada TWitter");
})

app.listen(process.env.PORT, ()=>{
    console.log(`Server started on PORT ${process.env.PORT}`);
})
