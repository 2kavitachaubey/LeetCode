/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function(s) {
    const chars = {
        'I':1,
        'V':5,
        'X':10,
        'L':50,
        'C':100,
        'D':500,
        'M':1000
    }
    let sum = 0;
    for(let i =0; i<s.length; i++){
        if(chars[s[i]] < chars[s[i+1]]){
            sum = sum + (chars[s[i+1]] - chars[s[i]]);
            i++;
        }else{
            sum = sum + chars[s[i]];
        }
    }
    return sum;
};