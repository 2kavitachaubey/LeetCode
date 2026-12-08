/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let left = 0;
    let maxLength = 0;
    for(let right = 0; right<s.length ; right++){
        let duplicate = true;

        while(duplicate){
            duplicate = false;
            for(let j = left; j<right; j++){
                if(s[j] === s[right]){
                    duplicate = true;
                    break;
                }
            }
            if(duplicate === true){
                left++;
            }
        }
        let currentLength = right -left +1;
        if (currentLength > maxLength) {
            maxLength = currentLength;
        }
    }
    return maxLength;
};