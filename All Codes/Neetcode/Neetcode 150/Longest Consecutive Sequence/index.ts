// Solution - by hashmap
// Time Complexity O(n)
// Space Complexity O(n)
// conceptually works by keeping the max length on map to avoid multiple times iterating 
function longestConsecutive(nums: number[]): number {

    if (nums.length == 0) return 0;

    const set = new Set(nums)
    let maxLength = 1;
    // key = num, value = maxlength
    const dp = new Map()
    for (const num of nums) {
        set.add(num);
        let length = 1;
        while (set.has(num + length)) {
            if (dp.has(num + length)) {
                length = length + dp.get(num + length);
                break;
            }

            length++;
        }
        maxLength = Math.max(maxLength, length);
        dp.set(num, length);
    }

    return maxLength;
}

console.log(longestConsecutive([0, 3, 2, 5, 4, 6, 1, 1]))
console.log(longestConsecutive([2,20,4,10,3,4,5]))
console.log(longestConsecutive([5, 3, 4, 2]))
console.log(longestConsecutive([]))