// Time Complexity = O(n)
// Space Complexity = O(1)
function maxProfit(prices: number[]): number {
    if(prices.length === 0) return 0;

    let ans = 0;
    let min =prices[0]!;

    for (const price of prices) {
        if(price > min){
            ans = Math.max(ans, price-min)
            continue
        }

        min = price
    }
    return ans
}

console.log(maxProfit([10,1,5,6,7,1])) // 6
console.log(maxProfit([10,9,8])) // 0
