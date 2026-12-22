/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function(s, t) {
    if(s.length !== t.length){
        return false;
    }
    const newS = new Map();
    const newT = new Map();
    for(let i = 0; i< s.length; i++){
        let st = s[i];
        let tt = t[i];
        if((newS.has(st) && newS.get(st) !== tt) ||
        (newT.has(tt)&& newT.get(tt) !== st)){
            return false;
        }
        newS.set(st,tt);
        newT.set(tt,st);
    }
    return true;
};