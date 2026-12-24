// time complexity = O(n^2)
// Space complexity = 
// - O(n)-> do as what i do in code where there's no side effect /
// - O(1)-> by sorting the source of the array we can achieve this
function threeSum(nums: number[]): number[][] {
    const sortedNums = [...nums].sort((a, b) => a - b);

    const answer: number[][] = []
    for (let i = 0; i < sortedNums.length; i++) {
        let curr = sortedNums[i]!;
        let prev = sortedNums[i - 1];

        // since the lowest number is positive, may skip due to no possibility to get 0
        if (curr > 0) break;

        // will skip for duplicate value
        if (i > 0 && curr == prev) {
            continue
        }

        let leftIdx = i + 1;
        let rightIdx = sortedNums.length - 1;

        while (leftIdx < rightIdx) {
            const left = sortedNums[leftIdx]!;
            const right = sortedNums[rightIdx]!;
            const sum = curr + left + right
            if (sum > 0) {
                rightIdx--;
                continue;
            }

            if (sum < 0) {
                leftIdx++;
                continue;
            }
            if (sum === 0) {
                answer.push([curr, left, right])
                leftIdx++;
                rightIdx--;
                // skip duplicate mid when we move and it have the same val;
                while (leftIdx < rightIdx && sortedNums[leftIdx] === sortedNums[leftIdx - 1]) {
                    leftIdx++;
                }
            }
        }
        leftIdx++;
    }
    return answer;
}

console.log(threeSum([-1, 0, 1, 2, -1, -4]))
console.log(threeSum([-4, -1, 0, 1, 2]))