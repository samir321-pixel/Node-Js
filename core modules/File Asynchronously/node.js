const fs=require('fs');
// fs.mkdir("samir", (err)=> {
//     console.log("Fodler added")
// });



// fs.writeFile("./samir/bio.txt", "samir is samir", (err)=>{
//     console.log("File Created");
// });

// fs.appendFile("./samir/bio.txt", " Please Like and share", (err)=>{
//     console.log("File Appended");
// });

// fs.readFile("./samir/bio.txt", "utf-8", (err, data)=>{
//     console.log(data);
// });

// fs.rename("./samir/bio.txt", "./samir/mybio.txt",(err)=>{
//     console.log("file renamed");
// });

// fs.unlink("./samir/mybio.txt", (err)=>{
//     console.log("file deleted");
// });

fs.rmdir('./samir',(err)=>{
    console.log("file deleted");
});