let arr = [
    {name: "A", age: 68, gender:'M'}, 
    {name: "B", age: 77, gender:'M'}, 
    {name: "C", age: 66, gender:'F'}, 
    {name: "D", age: 13, gender:'M'}, 
    {name: "E", age: 24, gender:'F'}, 
    {name: "F", age: 35, gender:'F'}, 
    {name: "G", age: 46, gender:'M'}, 
    {name: "H", age: 57, gender:'F'}, 
]
//Age of all men

// let males = arr.filter(function(obj){
//     return obj.gender == 'M'
// })

// let ageOfMales = males.map(function(male){
//     return male.age
// })

//chaining functions

let males = arr.filter(function(obj){
    return obj.gender == 'M'
}).map(function(n){
    return n.age
})

console.log(males)

//from transaction array filter out positive elements and calculate the total amount

const transactions = [1000, 3000, 4000, 2000, -898, 3800, -4500]

let totAmt = transactions.filter(function(val){
    return val>0
}).reduce(function(acc, value){
    let totAmt = value+acc
    return totAmt
}, 0)

console.log(totAmt)