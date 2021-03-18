const fs= require('fs')

//fs.mkdirSync("samir")


fs.writeFileSync('bio.txt', "samir saitwal")

//appending a data in current file
//fs.appendFileSync("bio.txt", " I am in buldana")

//read the data
const data=fs.readFileSync("bio.txt");
console.log(data);

//encoding the file

const data1=fs.readFileSync("bio.txt", "utf-8");
console.log(data1);

//rename a file
fs.renameSync("bio.txt", "mybio.txt")

//deleting everything
fs.rmdirSync("mybio.txt")