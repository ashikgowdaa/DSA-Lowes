// Remove Duplicates from Sorted Array – In-place deduplication.
function duplicate(array) {
  const sortedArray = array.sort();
  const storageArr = [];
  for (let i = 0; i < sortedArray.length; i++) {
    const findValue = storageArr.includes(sortedArray[i]);
    if (!findValue) {
      storageArr.push(sortedArray[i]);
    }
  }
  return storageArr;
}

// console.log(duplicate([1, 2, 1 ,5 ,2]));

// AND WHICH VALUES ARE REPEATED

function duplicateRepeatedElements(array) {
  const sortedArray = array.slice().sort();
  const duplicateElementArr = new Set();
  const duplicateElement = new Set();

  for (i = 0; i < sortedArray.length; i++) {
    if (!duplicateElementArr.has(sortedArray[i])) {
      duplicateElementArr.add(sortedArray[i]);
    } else {
      duplicateElement.add(sortedArray[i]);
    }
  }

  return  [...duplicateElement]
}

console.log(duplicateRepeatedElements([1, 1, 1, 2, 2, 3]));
