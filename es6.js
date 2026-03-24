//ecmascript6 - here, it is es version 6
//ECMA - european computer manufacturers association
//it is a standard that js follows
//this brought new features like let, const keyword, rest and spread operators, 
// template literals, classes, modules and many others!

//let and const keywords, why do we need them??
//problems with var: 
var a = 21
console.log(a)
var a = 35  //redeclaration of a variable!! it is not safe
console.log(a)

if(a===35){
    var b = 40
    console.log(b)
}
console.log(b) //b is outsode of its block!! this is called SCOPING issue
//variables decl. with var keyword are not block scoped, they are function scoped

function test(){
    var  c = 100
    console.log(c)
}

console.log(c) //here we get error and thus var is function scoped, but not block scoped!!
