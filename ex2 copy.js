const prompt = require("prompt-sync")();

const yourAge = Number(prompt("Enter your age: "));
const myAge =19;
if (yourAge>myAge){
    console.log(`you are ${yourAge -myAge} years older than me`);
}
   else if(yourAge<myAge){
    console.log(`I am ${myAge - yourAge} older than you`);
    
   }