const num=Number(prompt("Enter a number: "));
if (num%2===0){
    console.log(`${num} is even`);
}
else{
    console.log(`${num} is odd`);
}

const str ="Hello";
const reversedStr = str.split('').reverse().join('');
console.log(reversedStr);

const numArray=[1,2,3,4,5];
const sum =numArray.reduce((a,b) => a + b,0);
console.log(`Sum: ${sum}`);