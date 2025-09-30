// LOGIC
// WRITE ONE FUNCTION TO LOOP THROUGH IN REVERSE ORDER OF STRING (STR.LENGTH - 1)
// STORE IT IN RESULT EMPTY STRING USING STRING CONCATENATION
// LASTLY COMPARE

function checkPalindrome(str){
 return str === str.split('').reverse().join('')
}


console.log(checkPalindrome("aaa"))

function checkPalindrome2(str){
    let reversed = []
    let index = 0
    for(let i = str.length - 1 ; i >= 0 ; i--){
      reversed[index] = str[i]
      index++
    }
    return reversed.join('') === str
}
console.log(checkPalindrome2("amma"))