const num=[1,2,3,4,5];
const lastIndex=num.length -1;
const reversedArray=[];
for (let i=lastIndex;i>=0;i--){
    reversedArray.push(num[i]);
}
console.log(reversedArray);