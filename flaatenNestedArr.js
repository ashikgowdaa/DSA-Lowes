function nestedArr(arr){
    const result = [];
    const stack = [...arr];

    while(stack.length){
        const val = stack.pop();
        Array.isArray(val) ? stack.push(...val): result.push(val);
    }

    return result.reverse();

}

console.log(nestedArr([1,2,[3,4,[5,6,[7,8]]]]));