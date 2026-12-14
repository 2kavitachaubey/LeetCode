/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    let set = new Set();
    for(let i = 0; i< nums.length; i++){
        if(set.has(nums[i])){
            return true;
            break;
        }
        set.add(nums[i]);
        console.log(set);
    }
    return false;
};