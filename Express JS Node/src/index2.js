const exprees=require("express")
const app=exprees();
const hbs=require("hbs")
const path=require("path")
//const staticPath=path.join(__dirname, '../public')
const templateName=path.join(__dirname, '../src/templates/views')

const partialPath=path.join(__dirname, '../src/templates/partials')


app.set('view engine', "hbs");

app.set('views', templateName)

hbs.registerPartials(partialPath)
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

app.get("/about/*", (req, res)=>{
    res.render("404", {
        error: "Error Occured"
    })
})
app.get("*", (req, res)=>{
    res.render("404", {
        error: "Error Occured"
    })
})
app.listen(8000, ()=>{
    console.log("Listen to the port")
})