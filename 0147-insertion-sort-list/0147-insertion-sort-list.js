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
var insertionSortList = function(head) {
    if(head == null || (head.next == null)){return head;}
    const dummy = new ListNode(0);
    let current = head;
    while(current!==null){
        let newCurrent = current.next;
        let previous = dummy;
        while(previous.next !== null && previous.next.val< current.val){
            previous = previous.next;
        }
        current.next = previous.next;
        previous.next = current;
        
        current = newCurrent;
    }
    return dummy.next;
};