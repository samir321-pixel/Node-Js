const bioData={
    name:"samir",
    age:85,
};

console.log(bioData.name)

const jsondata=JSON.stringify(bioData);
console.log(jsondata);
//{"name":"samir","age":85}
const data=JSON.parse(jsondata);
console.log(data)
// /{ name: 'samir', age: 85 }
