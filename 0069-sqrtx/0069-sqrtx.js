/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function(x) {
    let sqrt = 0;
    while((sqrt+1) *(sqrt+1) <= x){
        sqrt++;
    }
    return sqrt;
};