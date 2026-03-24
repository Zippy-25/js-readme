//higher order functions that operate on other functions either by taking them as arguments or by returning them.
//a function that receives a function as an argument or returns a function as output

// let arr = [1,2,3,4,5]
// let sqr = []

// for(let i of arr) sqr.push(i*i)
// console.log(sqr)

//map - map will loop through every element of the array and will perform specific operations that u have provided
//map will return a new array with the results
const num = [1,2,3,4,5]
const sqr = num.map(function(n){
    return n*n
})

console.log(sqr)

//

const transactions = [1000, 3000, 4000, 2000, -898, 3800, -4500]

const inrtodollar = 80

dtrans = transactions.map(function(i){return i*inrtodollar})

console.log(dtrans)

//for each is similar to map, but it won't return any new array or value

transactions.forEach(function(i){console.log(i*inrtodollar)})