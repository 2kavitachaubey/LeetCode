/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    let area = 0;
    let newArea = 0;
    let left = 0
    let right = height.length-1;
    while(left < right){
        let width = right - left;
        let smallerHeight = Math.min(height[left],height[right]);
        newArea = smallerHeight * width;
        
        if(newArea>area){
            area = newArea;
        }
        if(height[left]<height[right]){
            left ++;
        }
        else{
            right--;
        }
    }
    return area;
};