//in JS objects are key value pair

var person = {
    firstname: 'Adam',
    lastname: 'Smith',
    age: 30,
    hasCar: false
}
console.log(person)

//dot notation-> to access the members of the object
console.log(person.age)

//bracket notation to access members, here key should be inside string
console.log(person['firstname'])

var tony = {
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

//in the above eg, we have object inside another object, city inside address 
// and adddress inside tony

console.log(tony.friends[1])

console.log(tony.address.city.name)

tony.isAvenger = false;

console.log(tony.isAvenger)

//to add an property inside the object

tony.movies = ['ironman1', 'ironman2']

console.log(tony)

//delete-> to delete a property

delete person.age
console.log(person)