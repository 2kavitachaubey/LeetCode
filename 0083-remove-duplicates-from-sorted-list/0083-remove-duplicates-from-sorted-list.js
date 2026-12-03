/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function(head) {
    const dummy = new ListNode(0);
    let current = dummy;
    let extra = null;
    while(head!==null){
        if(extra !== head.val){
            current.next = head;
            current = current.next;
            extra = head.val;
        }
        head=head.next;
    }
    current.next = null;
    return dummy.next;
};