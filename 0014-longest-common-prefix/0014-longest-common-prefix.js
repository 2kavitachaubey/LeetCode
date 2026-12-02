/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    if (strs.length === 0) return "";

    let len =strs[0].length;

    for(const elem of strs){
        if(elem.length <len){
            len = elem.length;
        }
    }
    let newStr = "";
    for(let i = 0; i<len ; i++){
        let currentChar = strs[0][i];
        for(const elem of strs){
            if(elem[i] !== currentChar){
                return newStr;
            }
        }
        newStr += currentChar;
    }
    return newStr;

};