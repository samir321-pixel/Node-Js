const fs=require('fs');
const http=require('http');
const server=http.createServer();
// server.on('request', (req, res)=>{
//     fs.readFile("input.txt", (err,data)=>{
//         if (err) return console.error(err);
//         res.end(data.toString());
//     })
// });

//2nd way

const rstream= fs.createReadStream("input.txt")
rstream.on('data',(chunkdata)=>{
    res.write(chunkdata);
})
rstream.on("end", (res)=>{
    res.end()
})
rstream.on('error', (err)=>{
    console.log(err)
})
server.listen(8000, "127.0.0.1");