function largestInteger(arr){
  const str = arr.map((item)=> String(item))
  
  for(let i  = 0; i < str.length;i++){
      for(let j = 0 ; j < str.length - i -1; j++){
          a = str[j]
          b = str[j + 1]
          if( b + a > a + b){
              [str[j] , str[j + 1]] = [str[j + 1] , str[j]]
          }
      }
      }
  
  return str.join('')
}

console.log(largestInteger([1,2,3]))
