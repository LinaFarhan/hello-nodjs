const fs=require('node:fs/promises');

 async function read(){
  const data= await fs.readFile('file.txt','utf8');
  console.log(data);
 }
 read();
const pathfile=require('path');
console.log(pathfile.join(__dirname,'public','index.html'));
