/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    let arr=[];
    let set=new Set;
    
     for(let i=0;i<nums2.length;i++){
        set.add(nums2[i]);
     }
     for(let i=0;i<nums1.length;i++){
        if(!arr.includes(nums1[i])){
        if(set.has(nums1[i])){
            arr.push(nums1[i]);
        }
        }
     }
     return arr;
};