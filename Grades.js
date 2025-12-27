const prompt = require("prompt-sync")();
const grade = Number(prompt("Enter your grade:"));

if (grade >=80 && grade <=100){
    console.log("A")
}
    else if(grade >=60 && grade <80){
        console.log("B")
    }
        else if(grade >=40 && grade <60){
            console.log("C")
        }
            else if(grade >=0 && grade <40){
                console.log("D")
            }