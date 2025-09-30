function validParenthesis(str){
    let store = [];
    const map  ={
        ")" :"(",
        "]" : "[", 
        "}" : "{" 
    }

    for (let i = 0 ; i < str.length; i++){
        if( str[i] === "(" || str[i] === "{" || str[i] === "["){
            store.push(str[i])
        }
        else{
            if(store.pop() !== map[str[i]]){
                return false
            }
        }
    }

    return store.length === 0
}

console.log(validParenthesis("([])"))

