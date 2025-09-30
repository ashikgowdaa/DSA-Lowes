function repeatingChar(str){
 const countMap = new Map();

 for(let char of str){
    countMap.set(char,(countMap.get(char) || 0) + 1)
 }

 for (let i = 0 ; i < str.length ;i++){
    if(countMap.get(str[i]) === 1){
        return str[i]
    }
 }

 return -1

}

console.log(repeatingChar("lleetcode"))

function reverString(str){
    const countObj = {}
    
    for (let letter of str){
        countObj[letter] = (countObj[letter] || 0) + 1
    }
     for(let i = 0; i < str.length ;i++){
         if(countObj[str[i]] === 1){
             return str[i]
         }
     }
     
     return "No value"
        
}
console.log(reverString("hhello"))