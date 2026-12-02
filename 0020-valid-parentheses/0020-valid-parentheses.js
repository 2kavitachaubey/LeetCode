/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    const stack = [];
    const pairs = {
        ')':'(',
        ']':'[',
        '}':'{'
    }
    for(const char of s){
        if(char==='(' || char==='[' || char==='{'){
            stack.push(char);
        }else{
            const lastPush = stack.pop();
            if(lastPush !== pairs[char]){
                return false;
            }
        }
    }
    return stack.length === 0;
};