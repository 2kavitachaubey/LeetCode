/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    let set = new Set();
    for(let n of nums1){
        if(set.has(n)){
            continue;
        }else{
            let i = 0;
            while(i<nums2.length){
                if(n === nums2[i]){
                    set.add(n);
                    break;
                }
                i++;
            }
        }
    }
    return [...set];
};