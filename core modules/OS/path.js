const path=require('path')
console.log(path.dirname('C:\Users\Criminal\Documents\GitHub\Node-Js\core modules\OS\path.js'));
console.log(path.extname('C:\Users\Criminal\Documents\GitHub\Node-Js\core modules\OS\path.js'));

console.log(path.basename('C:\Users\Criminal\Documents\GitHub\Node-Js\core modules\OS\path.js'));

console.log(path.parse('C:\Users\Criminal\Documents\GitHub\Node-Js\core modules\OS\path.js'))

const mpath=path.parse('C:\Users\Criminal\Documents\GitHub\Node-Js\core modules\OS\path.js');


console.log(mpath.name)