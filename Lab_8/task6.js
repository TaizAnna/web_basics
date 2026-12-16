function arrayDifference(arr1, arr2) {
  const count = {};
  for (let i = 0; i < arr2.length; i++) {
    const item = arr2[i];
    count[item] = (count[item] || 0) + 1;
  }

  const result = [];

  for (let i = 0; i < arr1.length; i++) {
    const item = arr1[i];

    if (count[item] && count[item] > 0) {
      count[item]--;
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(arrayDifference([1, 2, 2, 3, 4], [2, 3]));    
console.log(arrayDifference([1, 1, 2, 3], [1, 1, 1]));
console.log(arrayDifference([5, 6, 7], [1, 2]));