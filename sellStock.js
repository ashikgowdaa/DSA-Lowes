function bestSell(arr) {
  let minValue = arr[0];
  let maxProfit = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < minValue) {
      minValue = arr[i];
    } else {
      const profit = arr[i] - minValue;
      if (profit > maxProfit) {
        maxProfit = profit;
      }
    }
  }
return maxProfit;
}

console.log(bestSell([1, 2, 3]));

