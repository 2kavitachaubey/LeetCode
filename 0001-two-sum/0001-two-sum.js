/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const seq = {};
    for(let i = 0; i<nums.length; i++){
        let current = nums[i];
        if(seq[target-current] !== undefined){
            return [seq[target-current],i];
        }
        seq[nums[i]] = i;
    }
};