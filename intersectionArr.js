// TWO ARRAY FIND COMMON VALUE NAD RETURN THAT ARRAY O(N2)
function intersectionArr(arr1, arr2) {
  const resultArr = [];
  for (let i = 0; i < arr1.length; i++) {
    if (arr1.includes(arr1[i]) && arr2.includes(arr1[i])) {
      resultArr.push(arr1[i]);
    }
  }

  return resultArr;
}

console.log(intersectionArr([1, 2, 4, 5], [5, 2, 7, 5]));

// USING SET METHOD O(n)
function intersectionArr2(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  const result = [];

  for (let num of set1){
    if(set2.has(num)){
        result.push(num)
    }
  }

  return result
}

console.log(intersectionArr2([1, 2, 4 , 5], [5, 2, 7 , 5]));
