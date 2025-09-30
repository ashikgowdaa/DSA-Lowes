function traverseDiagonal(arr) {
  if (!arr.length || !arr[0].length) return [];

  let m = arr.length;
  let n = arr[0].length;
  let result = [];
  let row = 0;
  let col = 0;
  let direction = 1;

  for (let i = 0; i < m * n; i++) {
    result.push(arr[row][col]);
    // MOving up right
    if (direction === 1) {
      // there is no row to move
      if (col === n - 1) {
        row++;
        direction = -1;
      }
      // top edge scenarios
      else if (row === 0) {
        col++;
        direction = -1;
      } else {
        // normal case
        row--;
        col++;
      }
    }
    // moving left down
    else {
      if (row === m - 1) {
       
        col++;
        direction = 1;
      } else if (col === 0) {
          // left edge
      
        row++;
        direction = 1;
      } else {
        // normal
        row++;
        col--;
      }
    }
  }
  return result
}


const arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];
  
  console.log(traverseDiagonal(arr))