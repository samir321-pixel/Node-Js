const express=require("express");
const app=express();


app.get("/", (req,res)=>{
    res.send("Hello from samir")
});

app.listen(8000, ()=>{
    console.log("Listening")
})

