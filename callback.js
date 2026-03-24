// function printfirstname(first, cb){
//     console.log(first)
//     cb('Rogers')
// }

// printfirstname('Steve', printlastname)

// function printlastname(last){
//     console.log(last)
// }

//even number check 

const iseven = (n)=>{return n%2 == 0}

let printresult = (evenfun, num) =>{
    const even = evenfun(num)

    console.log(`The number ${num} is an even number ${even}`)
}

printresult(iseven, 9)
