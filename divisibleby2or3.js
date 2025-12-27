const number=12;

function isDivisibleby2and3(number){
 if (number % 2 === 0 && number % 3 === 0) {
    return true;
 } else {
    return false;
 }
}
console.log(isDivisibleby2and3(number));