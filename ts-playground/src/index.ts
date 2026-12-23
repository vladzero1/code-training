function twoSum(numbers: number[], target: number): number[] {
    let leftIdx = 0;
    let rightIdx = numbers.length - 1;
    let sum = numbers[leftIdx]! + numbers[rightIdx]!;
    while (target !== sum) {
        if (sum > target){
            rightIdx--;
            sum = numbers[leftIdx]! + numbers[rightIdx]!;
            continue;
        }
        if (sum < target){
            leftIdx++;
            sum = numbers[leftIdx]! + numbers[rightIdx]!;
            continue;
        }
    }

    return [leftIdx+1, rightIdx+1]
}

console.log(twoSum([1, 2, 3, 4], 3))