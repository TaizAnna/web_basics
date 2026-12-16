function maxSubArray (arr){
    let sum = arr [0];
    let best = arr [0];
    let start = 0;
    let form = 0;
    let to = 0;

for (let i = 1; i < arr.length; i++){
    if (sum < 0){
        sum = arr[i];
        start = i;
    } else {
        sum += arr[i];
    }
    if (sum > best){
        best = sum;
        form = start;
        to = i;
    }
}
 console.log("Підсумок: ", arr.slice(form, to + 1) );
 console.log("Сума: ", best);
}

maxSubArray([-2,1,-3,4,-1,2,1,-5,4]);