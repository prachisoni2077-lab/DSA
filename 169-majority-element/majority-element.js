/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let arr=nums.sort((a,b)=>a-b);
    let x=0;
    let count=0;
    let max=0;
    
    for(let i=1;i<arr.length;i++){
      if(arr[i]===arr[x]){
        count++;
      }else if(arr[i]!==arr[x]){
        x=i;
        count=1;

    }else{

        return 1;
    }
      max=Math.max(count,max);
    }
    return arr[max];
};