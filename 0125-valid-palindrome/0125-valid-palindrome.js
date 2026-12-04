/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let newString = "";
    for(let i = 0; i<s.length; i++){
        if(/[a-zA-Z0-9]/.test(s[i])){
            newString += s[i].toLowerCase();
        }
    }
    let left = 0;
    let right = newString.length -1;
    while(left<right){
        if(newString[left] !== newString[right]){
            return false;
        }
        left++;
        right--;
    }
    return true;
};