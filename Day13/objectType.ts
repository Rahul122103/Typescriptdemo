//1. Using object type (JS/TS)
//Basic way without strict typing:




/*
in this method we assign the value 

if we use type as Object then we can not access the varaible and function in this Type pf Object 


*/



let persondetail = {
    
    name: "Rahul",
    age: 27,
    running: function () {
        
        console.log(`${this.name} ,  age of  ${this.age} rinnig 10km/hrs `)
    }


}


// access the variable 
/* console.log(persondetail.age)
console.log(persondetail.name) */


persondetail.running()   // access method like this 

