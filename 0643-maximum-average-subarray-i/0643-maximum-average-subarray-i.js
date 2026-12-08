/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    let maxSum = 0;
    for(let i = 0;i<k; i++){
        maxSum += nums[i];
    }
    let avg = maxSum/k;
    let j = 0;
    for(let rest = k; rest<nums.length; rest++){
        maxSum += nums[rest];
        maxSum -= nums[j];
        let newAvg = maxSum/k;
        if(newAvg>avg){
            avg = newAvg;
        }
        j++;
    }
    return avg;
};