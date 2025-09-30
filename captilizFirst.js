// 8️⃣ Capitalize Words in a String – Write a function that takes a sentence as input and capitalizes the first letter of each word.

function capitalizeFirst(arr){

    for(let i = 0 ; i < arr.length; i++){
        const splittedArr = arr[i].split(" ")
        return splittedArr
    }

}

console.log(capitalizeFirst(["hello world there"]))