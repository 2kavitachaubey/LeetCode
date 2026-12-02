/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var searchInsert = function(nums, target) {
    if(nums.length===0){
        return 0;
    }
    let idx = 0;
    for(let i = 0; i<nums.length; i++){
        if(nums[i]===target){
            return i;
        }
        if(nums[i]<target){
            idx=i+1;
        }
    }
    return idx;
};