// time Complexity = O(n/2) ≈ O(n)
// space Complexity = O(1)
// note: 
// - specifically asking for space complexity by O(1)
// - the guardrail for infinite loop is not needed due to the answer for the case is ALWAYS exists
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
