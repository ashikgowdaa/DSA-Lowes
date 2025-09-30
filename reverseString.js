function reverseString(str) {
  return str.split("").reverse().join("");
}



function reverseString2(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i]
  }
  return reversed
}

console.log(reverseString2("reverse"));

// IN PLACE
function reverseString(string){
    const str = string.split('');
    let start = 0;
    let end = str.length - 1
    while(start < end){
        [str[start] , str[end]] = [str[end], str[start]]
        start++
        end--
    }   
   return str.join('')   
}

console.log(reverseString("ashik"))


console.log([1,2,3].reverse())

