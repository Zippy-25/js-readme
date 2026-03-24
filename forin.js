//in JS, the for in loop allows you to loop through the properties of an object

var colours = {
    prinmary: 'blue',
    secondary: 'red',
    ternary: 'white'
}

//syntax - here, the colour will specify each and every key and then we access the value

for(var colour in colours){
    console.log(colour +'->'+colours[colour])
}

//this forin can also used in arrays as they are also objects in js

var arr1 = ['yellow', 'green', 'orange']

for(var colour in arr1){
    console.log(colour + '->' + arr1[colour])
}
//here, colour specifies index!!