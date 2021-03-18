const os= require("os");
const free=os.freemem();
console.log(`${free/1024/1024/1024}`)

console.log(os.arch());

console.log(os.hostname())
console.log(os.platform())
console.log(os.networkInterfaces())
const total=os.totalmem();
console.log(`${total/1024/1024/1024}`)

console.log(os.userInfo())