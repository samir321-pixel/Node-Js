const express=require("express")
const app=express();

app.get('/', (req, res)=>{
    res.send("Home Page")
});

app.get('/about', (req, res)=>{
    res.status(200).send("About Page")
});

app.listen(8000, ()=>{
    console.log("listen")
})