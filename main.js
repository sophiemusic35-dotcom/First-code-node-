//console.log("hola mundo");
//crear un programa que identifique cuantos multoplos de 3 hay en un rango del 0 al 100 y que los imprima en consola

//let num = 0;
//for (let i = 0; i <= 100; i++){
//    if(i % 3 === 0){
//        console.log(i);
//        num++;
//    }
//}
//console.log("El numero de numeros multiplos de 3 entre 0 y 100 son :" + num);

import os from "os"

// console.log(os.arch());
// console.log(os. availableParallelism());
// console.log(os.cpus());
// console.log(os.endianness());
// console.log(os.freemem());
// console.log(os.getPriority());
// console.log(os.homedir());
// console.log(os.hostname());
// console.log(os.loadavg());
// console.log(os.networkInterfaces());
// console.log(os.platform());
// console.log(os.release());
// console.log(os.setPriority());
// console.log(os.tmpdir());
// console.log(os.totalmem());
// console.log(os.type());
// console.log(os.userInfo());
// console.log(os.uptime());
// console.log(os.version());
// console.log(os.machine());
// console.log(os.constants);

function info() {
    console.log(os.arch());
    console.log(os. availableParallelism());
    console.log(os.cpus());
    console.log(os.endianness());
    console.log(os.freemem());
    console.log(os.getPriority());
    console.log(os.homedir());
    console.log(os.hostname());
    console.log(os.loadavg());
    console.log(os.networkInterfaces());
    console.log(os.platform());
    console.log(os.release());
    // console.log(os.setPriority());
    console.log(os.tmpdir());
    console.log(os.totalmem());
    console.log(os.type());
    console.log(os.userInfo());
    console.log(os.uptime());
    console.log(os.version());
    console.log(os.machine());
    // console.log(os.constants);
}
console.log(info());

//const memory = os.freemem / 1024
//console.log (memory);