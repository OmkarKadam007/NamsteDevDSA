
function lowerBound(nums,target)
{
    let l=0;
    let r=nums.length-1;

    let ans=-1;
    while(l<=r)
    {
        let mid=Math.floor((l+r)/2);
        if(nums[mid]>=target)
        {
            ans=mid;
            r=mid-1;

        }
        
        else{
            l=mid+1;
        }
    }

    return ans;
}


let arr=  [3,5,8,15,19];
let target=9;

console.log(lowerBound(arr,target));

