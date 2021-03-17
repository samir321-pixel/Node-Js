const fs=require("fs");
//creating a new file
fs.writeFileSync("read.txt", "welcome to my channel");
//apending
fs.appendFileSync("read.txt", " How are u samir?")


//reading file
fs.readFileSync('read.txt');
const buf_data=fs.readFileSync("read.txt")
console.log(buf_data)

data=buf_data.toString();
console.log(data)


//to rename file

fs.renameSync('read.txt',"readwrite.txt");