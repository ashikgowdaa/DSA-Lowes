function findMaxWords(str) {
  let maxCount = 0;

  for (let i = 0; i < str.length; i++) {
    const count = str[i].split(" ").length;
    if (maxCount < count) {
      maxCount = count;
    }
  }
  return maxCount
}

console.log(findMaxWords(["hello there world", "hi there", "good morning n m 6"]));
