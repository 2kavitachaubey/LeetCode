/**
 * @param {number} n
 * @return {number}
 */
var reverseBits = function(n) {
    let bn = (n>>>0).toString(2).padStart(32,'0').split("");
    let left = 0 ;
    let right = bn.length-1;
    while(left<right){
        let temp = bn[left];
        bn[left] = bn[right];
        bn[right] = temp;
        left++;
        right--;
    }
    return parseInt(bn.join(""),2);
};