//find and find index
//find returns the first element that satisfies the condition

const transactions = [1000, 3000, 4000, 2000, -898, 3800, -4500]

let firstWithdrawl = transactions.find(function(n){return n<0})
console.log(firstWithdrawl)

//findindex - it returns the index 
let firstWithdrawlIndex = transactions.findIndex(function(n){return n<0})
console.log(firstWithdrawlIndex)

//some - retuns a boolean value, and return true, if even one element satisfies the condition

const transactions1 = [-1000, -3000, -4000, -2000, -898, -3800, -4500]

result = transactions1.some(function(n){
    return n>0
})
console.log(result)

//every - every element should satisfy the condition 

resultevery = transactions1.every(function(n){
    return n<0
})
console.log(resultevery)