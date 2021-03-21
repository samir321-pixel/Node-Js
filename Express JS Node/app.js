const express=require("express");
const app=express();


app.get("/", (req,res)=>{
    res.send("Hello from samir")
});

app.get("/about", (req,res)=>{
    res.send("Hello from about")
});

app.listen(8000, ()=>{
    console.log("Listening")
})

