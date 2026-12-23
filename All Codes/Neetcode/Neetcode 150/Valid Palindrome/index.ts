// time Complexity = O(n/2) ≈ O(n)
// space complexity = O(1) - practically no extra memory needed due to usage of two pointer
function isPalindrome(s: string): boolean {
    function isAlphaNumeric(s: string) {
        return !/[^a-z0-9A-Z\d]/i.test(s);
    }

    if (s.length === 0) return false

    let left = 0;
    let right = s.length - 1;
    while (left < s.length / 2) {
        let leftPtr = s[left]!
        if (!isAlphaNumeric(leftPtr)) {
            left++;
            continue
        }
        let rightPtr = s[right]!
        if (!isAlphaNumeric(rightPtr)) {
            right--;
            continue
        }

        if (leftPtr.toLowerCase() === rightPtr.toLowerCase()) {
            left++;
            right--;
            continue
        }

        return false;
    }

    return true
}

console.log(isPalindrome("Was it a car or a cat I saw?"))
console.log(isPalindrome("cac"))
console.log(isPalindrome("cat"))
console.log(isPalindrome(""))