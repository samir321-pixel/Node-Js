const exprees=require("express")
const app=exprees();

const path=require("path")
const staticPath=path.join(__dirname, '../public')
const templateName=path.join(__dirname, '../src/templates')
app.set('view engine', "hbs");

app.set('views', templateName)
//app.use(exprees.static(staticPath))

app.get("/", (req,res)=>{
    res.render('index',{
        name:"samir"
    });
})

app.get("/about", (req,res)=>{
    res.render('about');
})

// app.get("/",(req, res)=>{
//     res.send("Hello From Other Side ")

// })

app.listen(8000, ()=>{
    console.log("Listen to the port")
})