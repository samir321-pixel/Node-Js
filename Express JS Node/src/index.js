const express=require("express");
const path=require("path");

const app=express();
console.log(__dirname);
console.log(path.join(__dirname, '../public'))
const staticPath=path.join(__dirname, '../public')

app.use(express.static(staticPath));


app.get("/", (req,res)=>{
    res.send("Hello from samir")
});

app.get("/about", (req,res)=>{
    res.send("Hello from about")
});

app.listen(8000, ()=>{
    console.log("Listening")
})

