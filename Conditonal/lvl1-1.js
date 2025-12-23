const age=Number(prompt("Enter your age:"));
if (age>=18){
    console.log("You are old enough to drive");
}
else{
    const yearsLeft=18-age;
    console.log(`You need ${yearsLeft} more years to learn to drive`);
}
