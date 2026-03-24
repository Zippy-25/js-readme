//basic function in js

function greet(){
    console.log('Hello')
}

greet()

//parameters and arguments

function add(a, b) {console.log(a+b)}
add(2, 3)

//function as an expression, this function doesn't have a name, 
//it is known as anonymous function, and we can also return values from these functions

var add = function(a,b){
    console.log(a+b)
}

var sum = add

sum(2,4)

//why do we need to make a function as an variable and assign it to another one??
