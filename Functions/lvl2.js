function solveQuadratic(a = 0, b = 0, c = 0) {
  if (a === 0 && b === 0 && c === 0) return [0];

  if (a === 0) {
    // linear: bx + c = 0
    return [-c / b];
  }

  const discriminant = b * b - 4 * a * c;

  if (discriminant < 0) {
    return []; // no real roots
  } else if (discriminant === 0) {
    const x = -b / (2 * a);
    return [x];
  } else {
    const sqrtD = Math.sqrt(discriminant);
    const x1 = (-b + sqrtD) / (2 * a);
    const x2 = (-b - sqrtD) / (2 * a);
    return [x1, x2];
  }
}


function printArray(arr){
    for(i=0 ;i <arr.length;i++){
        console.log(arr[i]);
    }
}
printArray([5,25,15,30,45]);



    function showDateTime() {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}`;
}
console.log(showDateTime());

function reversedArray(arr){
    const result =[];
    for (let i=arr.length-1;i>0;i--){
        result.push(arr[i]);

    }
    return result;
}

function captializeArray(arr){
    const result=[];
    for (let i=0; i<arr.length;i++){
        result.push(arr[i]).toUpperCase();
    }
    return result;
}