//console.log(this) //empty object

// function displayThis(){
//     console.log(this) //here, it refers to global object
// }
// displayThis()

// let obj = {
//     name:'Joe',
//     age:23,
//     myfun : function(){
//         console.log(this)  //method inside an object refers to that particular obj itslef
//         console.log(this.name)
//     }
// }

//obj.myfun()//prints the entire obj

//obj->fun->fun:  global obj is returned
let obj = {
    name:'Joe',
    age:23,
    myfun1 : function(){
        function myfun2(){
            console.log(this)  //method inside an object refers to that particular obj itslef
        }
        myfun2()
    }
}

obj.myfun1()



