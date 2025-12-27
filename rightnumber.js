function getValidNumber() {
    let number;

    do{
        number = prompt("Enter a number between 1 and 10");
        number = Number(number);
    }
    while (isNaN(number) || number === "" || number < 1 || number > 10);
    
    alert(`entered the number: ${number}`);

}

getValidNumber();