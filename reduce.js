//we need sum of every element in an array

let num = [1, 2, 3, 4, 5]

// let sum = 0
// for(let i of num){
//     sum+=i
// }
// console.log(sum)

//using reduce method - returns a single result
//reduce(accumulator, value), here sum acts as an acc.

let result = num.reduce(function(acc, value){
    let updatedSum = acc+value
    console.log(acc, updatedSum)
    return updatedSum
}, 0) //here 0 is the accumulator value or initial value

let product = num.reduce(function(acc, value){
    let updatedProduct = acc*value
    return updatedProduct
},1)
console.log(product)