const array = [1, 4, 5, 5];
const target = 6;

// BRUTE FORCE METHOD
function twoSum(array, target) {
  for (let i = 0; i < array.length; i++) {
    for (let j = i + 1; j < array.length; j++) {
      if (array[i] + array[j] === target) {
        return [i, j];
      }
    }
  }
}

// console.log(twoSum(array, target));

// HASH MAP APPROACH
function haspMap(array, target) {
  const mappedValue = new Map();

  for (let i = 0; i < array.length; i++) {
    const comp = target - array[i];
    if (mappedValue.has(comp)) {
      return [mappedValue.get(comp), i];
    }
    mappedValue.set(array[i], i);
  }
  return "No value found";
}

const array2 = [1, 4, 5, 5];
const target2 = 7;


// console.log(haspMap(array2, target));

function twoSumObj(array, target) {
  const obj = {};
 for(let i = 0 ;i < array.length ; i++){
  const shortageValue = target - array[i];
  if(obj.hasOwnProperty(shortageValue)){
    return[obj[shortageValue], i];
  }
  obj[array[i]] = i
 }
}
console.log(twoSumObj(array2, target2));
