//pure function: given the same input, returns the same output, produces no side effects

var a = 4
function add(x){
    console.log(x+a)
}
add(2)

//in this function, even passing same input, we can get different outputs, based on a
//same input will not give same output, so let's say the above eg is an impure function

function add1(x,a){
    //console.log(x+a)  here the function uses an external resource, console to print the value
    return x+a  //this is preferred, as it won't depend on external values or resource
}

add(2,4) 
//this is an pure function