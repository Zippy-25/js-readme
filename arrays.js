//arrays provides us an ordered collection of data

var arr = [12, 'CAT', true, 12.4]

console.log(arr)

//accessing the elements of an array

console.log('arr[1] contains',arr[1])

arr[1] = 'Dog'

console.log('arr[1] changed value',arr[1])

//length property
console.log('array length using length property', arr.length)

//inbuilt js array methods
var arr2 = [12, 14, 16, 56, 57]

//pop takes out the last element form the array
arr2.pop()
console.log('popped array',arr2)

//push adds an element to the end
arr2.push(100)
console.log('pushed array', arr2)

//shift method - removes the first element
arr2.shift()
console.log('shifted array', arr2)

//unshift adds an element to the starting of an array
arr2.unshift(20)
console.log('unshifted array', arr2)