const exprees=require("express")
const app=exprees();

const path=require("path")
app.use(exprees.static(path.join(__dirname, '../public')))
app.get("/",(req, res)=>{
    res.send("Hello From Other Side ")

})

app.listen(8000, ()=>{
    console.log("Listen to the port")
})