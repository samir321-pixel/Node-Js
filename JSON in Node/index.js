const bioData={
    "name":"samir",
    "age":28
};


const fs= require("fs")
// console.log(bioData.name)

// const jsondata=JSON.stringify(bioData);
// console.log(jsondata);
// //{"name":"samir","age":85}
// const data=JSON.parse(jsondata);
// console.log(data)
// // /{ name: 'samir', age: 85 }


// const jsonData=JSON.stringify(bioData);
// fs.writeFile("json1.json", jsonData,(err)=>{
//     console.log("done");
// });


fs.readFile("json1.json","utf-8",(err, data)=>{
    console.log(data);
    const orgdata=JSON.parse(data)
    console.log(orgdata)
})