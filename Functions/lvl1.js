function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}

console.log(fullName("Vinayak", "Dubey"));

const addNumbers = (num1, num2) => num1 + num2;
console.log(addNumbers(5, 10));

const areaOfCircle = (radius) => 3.14 * radius * radius;
console.log(areaOfCircle(5));

function areaOfCircle2(r) {
  const pi = Math.PI;
  return pi * r * r;
}
console.log(areaOfCircle2(7));

function bmi(weight, height) {
  const value = weight / (height * height);
  if (value < 18.5) {
    return `BMI : ${value.toFixed(1)} (Underweight)`;
  } else if (value < 25) {
    return `BMI : ${value.toFixed(1)} (normal)`;
  } else if (value < 30) {
    return `BMI : ${value.toFixed(1)} (overweight)`;
  } else {
    return `BMI : ${value.toFixed(1)} (obese)`;
  }
}
console.log(bmi(94,1.88));


