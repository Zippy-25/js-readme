'use strict'

console.log(this) //empty obj

function displayThis(){
    console.log(this)
}

let obj = {
    name:'Joe',
    age:23,
    myfun : function(){
        console.log(this)  //method inside an object refers to that particular obj itslef
        console.log(this.name)
    }
}
obj.myfun()//prints the entire obj

//obj->fun->fun:  global obj is returned
let obj1 = {
    name:'Joe',
    age:23,
    myfun : function(){
        function myfun3(){
            console.log(this)  //method inside an object refers to that particular obj itslef
        }
        myfun3()
    }
}
obj1.myfun()