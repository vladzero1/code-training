function trap(height: number[]): number {
    let ans = 0;
    let leftPtr = 0;

    // find first wall
    while (true) {
        const leftWall = height[leftPtr]!;
        if (leftWall === 0) {
            leftPtr++
        }
        break;
    }

    let rightPtr = leftPtr + 1;

    let temp = 0
    let highestSameWall = 0;
    // to track double sum on both ways from front and back
    let sumWaterOfHighestSameHeightWall = 0;
    while (rightPtr < height.length) {
        const leftWall = height[leftPtr]!;
        const rightWall = height[rightPtr]!;
        if (rightWall === leftWall) {
            if (highestSameWall === rightWall) {
                sumWaterOfHighestSameHeightWall += temp;
            } else {
                sumWaterOfHighestSameHeightWall = temp;
            }
            highestSameWall = Math.max(rightWall, highestSameWall)

            leftPtr = rightPtr;
            rightPtr++;
            ans += temp;
            temp = 0;
            continue
        }
        if (rightWall > leftWall) {
            leftPtr = rightPtr;
            rightPtr++;
            ans += temp;
            temp = 0;
            continue
        }
        if (rightWall < leftWall) {
            temp += Math.abs(leftWall - rightWall);
            rightPtr++;
            continue
        }
    }

    rightPtr = height.length - 1;
    temp = 0;
    let highestSameWallSecondRun = 0;
    // find first wall
    while (true) {
        const rightWall = height[rightPtr]!;
        if (rightWall === 0) {
            rightPtr--;
        }
        break;
    }
    leftPtr = rightPtr - 1;

    while (leftPtr >= 0) {
        const leftWall = height[leftPtr]!;
        const rightWall = height[rightPtr]!;
        // console.log(`leftWall=${leftWall}, rightWall=${rightWall}, diff= ${Math.abs(leftWall - rightWall)}, temp=${temp}`)
        if (leftWall === rightWall) {
            highestSameWallSecondRun = Math.max(rightWall, highestSameWall)
        }
        if (leftWall >= rightWall) {
            rightPtr = leftPtr;
            leftPtr--;
            ans += temp;
            temp = 0;
            continue
        }
        if (rightWall > leftWall) {
            temp += Math.abs(leftWall - rightWall);
            leftPtr--;
            continue
        }
    }

    if (highestSameWall === highestSameWallSecondRun) {
        ans -= sumWaterOfHighestSameHeightWall;
    }
    // console.log("======")
    return ans;
}

console.log(trap([0,2,0,3,1,0,1,3,2,1])) // 9
console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])) // 6
console.log(trap([2,0,2])) // 2
console.log(trap([2, 0, 2, 0, 1, 0, 3])) // 2