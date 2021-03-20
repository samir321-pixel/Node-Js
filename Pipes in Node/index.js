const fs=require("fs")
const rstream=fs.createReadStream("input.txt")
const http=require('http');
const server=http.createServer();
rstream.pipe(res);

server.listen(8000,"127.0.0.1")