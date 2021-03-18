const fs=require("fs")
//creating a file
// fs.writeFile('read.txt', "today is my day", (err)=>{
//     console.log("file is created")
//     console.log(err)
// });


//appended file
// fs.appendFile('read.txt', "Like me", (err)=>{
//     console.log("file is appended")
//     console.log(err)
// });


//read File
fs.readFile('read.txt','UTF-8', (err, data)=>{
    console.log(data)
});