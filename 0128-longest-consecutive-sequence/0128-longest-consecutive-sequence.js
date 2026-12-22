/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    let set = new Set(nums);
    let longest = 0;
    for(let n of set){
        if(!set.has(n-1)){
            let count = 1;
            let current = n;

            while(set.has(current+1)){
                count++;
                current++;
            }

            if(count>longest){
                longest=count;
            }
        }
    }
    return longest;
};