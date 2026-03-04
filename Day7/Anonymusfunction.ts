/*
An anonymous function does not have a name. It is usually assigned to a variable. 
Syntax 
let variableName = function(parameters): returnType { 
  // function body 
};    // If have parameter and return type - it just a example 



*/


  let sum =  function(a: number, b: number):number {    // no need to define type of variable ( sum )
        return a + b;
}
    

let res: number = sum(10, 20)
   console.log(res)