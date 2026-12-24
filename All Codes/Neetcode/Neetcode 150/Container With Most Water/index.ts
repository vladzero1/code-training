// Time Complexity = O(n)
// Space Complexity = O(1)
function maxArea(heights: number[]): number {
    let ans = 0;

    let leftPtr = 0;
    let rightPtr = heights.length - 1
    while (leftPtr < rightPtr) {
        const leftWall = heights[leftPtr]!;
        const rightWall = heights[rightPtr]!;
        const area = Math.min(leftWall, rightWall) * (rightPtr - leftPtr);
        ans = Math.max(ans, area)

        if (leftWall > rightWall) {
            rightPtr--;
            continue;
        }
        leftPtr++;
    }
    return ans;
}

console.log(maxArea([1, 7, 2, 5, 4, 7, 3, 6]))