var a =20
var a = 35
//let doesn't allow redeclaration
//let b = 30
let b = 45  //we can reassign b

console.log(a)
console.log(b)

//variables declared with let are block scoped
if(true){
    let c = 40
    console.log(c)
}
//console.log(c)

//const - reassign is not allowed!!, all other properties are similar to let

const d = 10
console.log(d)
d = 20
console.log(d)