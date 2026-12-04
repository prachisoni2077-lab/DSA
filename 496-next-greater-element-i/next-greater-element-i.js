/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */

var nextGreaterElement = function(a1, arr) {
    let ngeMap = {};
    let stack = [];
    let n = arr.length;

    for (let i = n - 1; i >= 0; i--) {

        while (stack.length && stack[stack.length - 1] <= arr[i]) {
            stack.pop();
        }

        if (stack.length === 0) {
            ngeMap[arr[i]] = -1;
        } else {
            ngeMap[arr[i]] = stack[stack.length - 1];
        }

        stack.push(arr[i]);
    }

    let ans = [];

    for (let i = 0; i < a1.length; i++) {
        ans.push(ngeMap[a1[i]]);
    }

    return ans;
};
