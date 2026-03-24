//creates a loop iterating over iterable abjects(if we have array, we can iteraate over it, 
//another example is string)

var score = [40, 60, 80, 30, 90, 45]

for(var i of score) console.log(i)
//here, the variable, i takes the value of the element, and not index as did by for in loop
//for in makes the var to take up the key or index value
//in for of, how can we take the index value?? we have method known as entries()

let colours = ['Red', 'Violet', 'Green']

//entirs will give the index in the first var and the value in next var
for(var [index, color] of colours.entries()) console.log(index+'->'+color)

//strings

var str = 'Strings'

for(var i of str) console.log(i)
