const prompt = require("prompt-sync")();

const age=Number(prompt("enter your age"));
if (age>=18){
    console.log("you are old enough to drive");
}
 else{
    const yearsLeft=18-age;
    console.log(`you will be able to drive after ${yearsLeft} years`);
 }