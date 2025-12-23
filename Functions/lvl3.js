// function userIdGenerator(){
//     const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
//     const charCount= parseInt(prompt('Enter the number of characters for the user ID:'),10);
//     const idCount= parseInt(prompt('Enter the number of IDs to generate:'),10);
//     const ids = [];
    
//     for (let i=0;i<idCount;i++){
//         let id ='';
//         for (let j =0;j<charCount;j++){
//             const index= Math.floor(Math.random()*chars.length);
//             id += chars[index];
//         }
//         ids.push(id);
//     }
//     return ids.join('\n');
// }
// const generatedId=userIdGenerator();
// console.log(generatedId);

function printArray(arr){
    for(let i=0;i<arr.length;i++){
        console.log(arr[i]);
    }

}



function showDateTime(){
    const now= new Date();
    const day= String(now.getDate()).padStart(2,'0');
    const month =String(now.getMonth()+1).padStart(2,'0');
    const years = String(now.getFullYear());
    const hours = String(now.getHours()).padStart(2,'0');
    const minutes = String(now.getMinutes()).padStart(2,'0');
  console.log(`${day}/${month}/${years} ${hours}: ${minutes}`);
}
console.log(showDateTime());


function swapValues(x,y){
    const temp =x;
     x = y;
     y=temp;
    console.log(`x =>${x}, y=>${y}`);
}
console.log(swapValues(3,4));

function reversedArray(arr){
    const result=[];
    for(let i=arr.length-1;i>=0;i--){
        result.push[arr[i]];
        
    }
 return result;
}

function captializeArray(arr){
    const result =[];
    for (let i=0;i<arr.length;i++){
        result.push(String[arr[i]].toUpperCase());
    }
    return result;
}

function addItem(item){
    const array=[];
    array.push(item);
    return array;
}
function removeItem(index){
    const array=[1,2,3,4,5,6]
    if (index<0 || index >=array.length) return array;
    array.splice(index,1);
    return array
}

function evenAndOdd(n){
    let evens= 0;
    let odd=0;

    for (let i=0;i<=n;i++){
        if(i%2===0) even++;
         else odd++;
    }
    console.log(`${even}`);
    console.log(`${odd}`);

}