//we will be given a number and we have to check that if the square of that number is even or not

const a = 5;

let even;

if(a*a%2 == 0)    even = true;
else even = false

console.log(even)

//declarative code

const checkforsquare = (x)=> (x*x % 2 == 0)? true: false

console.log(checkforsquare(4))