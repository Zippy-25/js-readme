//destructuring makes it possible to unpack values from arrays, 
// or properties from objects, into distinct variables

let arr = ['Hi', 'I',, 'am', 'Joe']

let [a, b, c, d, e] = arr  //arr, so use []
//put every values of arr to a, b, c, d in sequence

console.log(a)
console.log(b)
console.log(c)  //empty, and hence undefined will be printed

//lets see how we can destructure an object

let myo = {
    name: 'joe',
    age: 25,
    desig: 'student'
}

//to destructure the object

let{h, i, j} = myo

console.log(h)
console.log(i)
console.log(j) 

//undefined, as object can be destructued only with same key names

let{name, age, desig} = myo

console.log(name)
console.log(age)
console.log(desig) 

//if we need alternate name

let{name:n, age:g, desig:s} = myo
console.log(n)
console.log(g)
console.log(s) 

//if we have nested object, obj1:{obj2: {obj3: var_name}}

let tony = {
    firstname: 'Tony',
    lastname: 'Stark',
    friends: ['Bruce', 'Peter', 'Captain'],
    address:{
        state: 'New York',
        city:{
            name: 'Brooklyn',
            pincode: 123456
        }
    }, 
    isAvenger: true
}
let{firstname: z, lastname: y, friends: x, address:{city:{pincode:w}}, isAvenger: v} = tony

console.log(z)
console.log(y)
console.log(x)
console.log(w)
console.log(v)
