/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    const freq = new Map();
    for(let s of strs){
        let newS = s.split("").sort().join("");
        if(!freq.has(newS)){
            freq.set(newS,[]);
        }
        freq.get(newS).push(s);
    }
    return [...freq.values()];
};