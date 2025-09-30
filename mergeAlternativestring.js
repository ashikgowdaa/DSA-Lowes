function mergeAlterString(s, t){
    let mergedString = '';
    let i = 0;

    while(i < s.length || i < t.length) {
        if(i < s.length){
            mergedString += s[i]
        }
        if(i < t.length){
            mergedString += t[i]
        }
        i++;

    }

    return mergedString;
}

console.log(mergeAlterString("ahk", "si")); // Output: "adbcef"
