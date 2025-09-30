function checkElementExist(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == target) {
      return i;
    }
  }
  return "not found";
}

console.log(checkElementExist([1, 2, 3], 2));
