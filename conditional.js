var myScore = 92

if(myScore > 90)
    console.log('first class')

else{
    console.log('nope, lost first class')
}

//else if 
// 90 to 100 - A, 70 to 89 - B, 50 to 69 - C, lower than 50 - F

var score = 7

if(score > 90) console.log('A')
else if(score > 70 && score < 90) console.log('B')
else if(score > 50 && score < 70) console.log('C')
else console.log('F')
