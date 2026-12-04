/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} headA
 * @param {ListNode} headB
 * @return {ListNode}
 */
var getIntersectionNode = function(headA, headB) {
    let copyA = headA
    while(copyA !== null){
        let copy = headB;
        while(copy !== null){
            if(copy === copyA){
                return copyA;
            }
            copy = copy.next;
        }
        copyA= copyA.next;
    }
    return null;
};