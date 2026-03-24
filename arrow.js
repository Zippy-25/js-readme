//arrow function: just see the syntax, but why do wee need this?? lets see after oops concept

let a = 2

let test1 = ()=> console.log(a+2)  //one line, so {} not req

let test2 = a=>{    //for single parameter, curly braces not req!
    console.log(a*2)
}

let test3 = (a,b)=>{
    console.log(a+b)
}

test1()
test2(4)
test3(2,6)