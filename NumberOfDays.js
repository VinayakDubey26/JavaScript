const prompt = require("prompt-sync")();
const raw=prompt("Enter month:");
const month= raw ? raw.toLowerCase().trim():'';




let days;

switch (month) {
  case "january":
  case "march":
  case "may":
  case "july":
  case "august":
  case "october":
  case "december":
    days = 31;
    break;

  case "april":
  case "june":
  case "september":
  case "november":
    days = 30;
    break;

  case "february":
    days = 28;
    break;

  default:
    days = "Invalid month name";
}

console.log(`${month.charAt(0).toUpperCase() + month.slice(1)} has ${days} days.`);
console.log(`${month.charAt(0).toUpperCase() + month.slice(1)} has ${days} days.`);