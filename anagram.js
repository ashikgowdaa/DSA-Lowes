function anagramValid(val1, val2) {
  if (val1.length !== val2.length) return false;

  const sortedVal1 = val1.split('').sort().join('')
  const sortedVal2 = val2.split('').sort().join('')
  return sortedVal1 === sortedVal2
}

// console.log(anagramValid("rat", "taar"));
// console.log(anagramValid("rat", "tar"));


function anagramValidTest(val1, val2){
    if(val1.length !== val2.length) return false;

    const count = {};

    for(let char of val1){
        count[char] = (count[char] || 0) + 1
    }

    for (let char of val2){
       if (!count[char]) return false
       count[char]--
    }
 
    return true
}
console.log(anagramValidTest("rat", "tar"));