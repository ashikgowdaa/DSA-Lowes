function moverZero(num) {
  let zeroIndex = 0;

  for (let i = 0; i < num.length; i++) {
    if (num[i] !== 0) {
      num[zeroIndex] = num[i];
      zeroIndex++;
    }
  }
//   replace the index with 0 or else older values will reflect
  for (let i = zeroIndex; i < num.length; i++) {
    num[i] = 0;
  }
  return num;
}

console.log(moverZero([1, 2, 0, 5, 0, 3]));
