/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let newString = s.trimEnd("");
    let i= newString.length-1;
    let count = 0;
    while(i>=0 && newString[i]!==" "){
        count++;
        i--;
    }
    return count;
};