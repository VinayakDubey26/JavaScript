let numbersArray = [];

function addNumber(number) {
    if (!isNaN(number)) {  // Check if the input is a number
        numbersArray.push(Number(number));
        console.log("Number added:", number);
        console.log("Current array:", numbersArray);
    } else {
        console.log("Please enter a valid number.");
    }
}