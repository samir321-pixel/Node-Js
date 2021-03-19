const EventEmitter=require("events");
const event=new EventEmitter();

// event.on('sayMyName', ()=>{
//     console.log("Samir")
// });

// event.on('sayMyName', ()=>{
//     console.log("Vinod")
// });

event.on('checkPage', (sc, msg)=>{
    console.log(`status code is ${sc} and the page is ${msg}`)
});
// event.emit('sayMyName');
event.emit("checkPage", 200, "ok");