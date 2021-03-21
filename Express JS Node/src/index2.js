const exprees=require("express")
const app=exprees();
app.get("/",(req, res)=>{
    res.send("Hello From Other Side ")

})

app.listen(8000, ()=>{
    console.log("Listen to the port")
})