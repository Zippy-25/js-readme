//check for even numbers in an array and put them in a seperate array

let numbers = [1, 2, 3, 4, 5, 6, 7, 8]

let even = []
for(let i of numbers){
    if(i % 2 ==0)
        even.push(i)
}
console.log(even)

//the above imperative code can be replaced with a method
//in this code, we need to check for a consition and then push the value in a new array
//filter returns a new array with elements that passes the condn

let evenNum = numbers.filter(function(n){
    return n%2 == 0
})
console.log(evenNum)


