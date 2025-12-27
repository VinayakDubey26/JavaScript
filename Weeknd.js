const prompt = require("prompt-sync")();
const raw = prompt("What day is today?");
const day = raw ? raw.toLowerCase().trim():'';

const weekend =['saturday','sunday'];
const weekday =['monday','tuesday','wednesday','thursday','friday'];

if (weekend.includes(day)){
    console.log("its a weekend");
}
else if (weekday.includes(day)){
    console.log("its a weekday");
}