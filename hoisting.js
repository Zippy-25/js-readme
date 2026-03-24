//here, we get undefined for a but not for function...the function executes,
//  to understand this, we need to understand the execution of JS
//in mem, variables with auto scope are with value undefined, whereas functions get 
//their definitions in memory itself, before code exec, that's why function calls before 
// defining the function is valid
//hoisting is a concept in JS which allows us to move the declarations on the top
console.log(a)
greet()

var a = 'hi'

function greet(){
    console.log('Hello')
}

add(3,4)
//this will result in error, as this add is a variable with value set to undefined in mem
//so, here we try to call undefined which is an error
//this is useful because, we can't call a function that is not defined yet!
var add = function(a, b){
    console.log(a+b)
}