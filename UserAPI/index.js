const http=require("http");
const fs= require("fs")
const server=http.createServer((req, res)=>{
    //console.log(req.url);
    if(req.url=="/"){
        res.end('Hello from other sides');
    } else if(req.url=="/about"){
        res.write("Hello from About page")
        res.end();
    } else if(req.url=="/userapi"){
        fs.readFile('./api.json', "utf-8", (err, data)=>{
            //res.end(data);
            res.writeHead(200, {"content-type":"application/json"})
            const objData=JSON.parse(data);
            res.end(objData["links"]["self"]);
        });
    }else{
        res.writeHead(404, {"Content-type":"text/html"});
        res.end("<h1>404 error</h1>")
    }
});

server.listen(8000, "127.0.0.1", ()=>{
    console.log("listening")
})
