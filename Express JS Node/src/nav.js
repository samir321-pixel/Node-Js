const express=require("express")
const app=express();

app.get('/', (req, res)=>{
    res.write("<h1>Home Page</h1>")
    res.write("<h1>Home Page From write</h1>")
    res.send();
});

app.get('/about', (req, res)=>{
    res.status(200).send("About Page")
});

app.get('/temp', (req, res)=>{
    res.status(200).send([
        {
            id:1,
            name:"vinod",
        }
    ])
});

app.get('/temp2', (req, res)=>{
    res.status(200).json([
        {
            id:1,
            name:"vinod",
        }
    ])
});
app.listen(8000, ()=>{
    console.log("listen")
})