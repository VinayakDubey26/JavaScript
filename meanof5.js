let numbers = [5, 10, 15, 20, 25];

let sum = 0;
for (let i = 0; i <numbers.length;i++){
    sum += numbers[i];
}
let mean = sum / numbers.length;

console.log("Mean of the array is: " + mean);