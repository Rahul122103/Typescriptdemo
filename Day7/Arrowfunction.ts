/*
3. Arrow Functions (Lambda Functions) 
Arrow functions provide a shorter syntax for writing functions. 
Syntax 
 let variable = (parameters): returnType => expression;


Key Points 
• Uses => (fat arrow) instead of function keyword. 
• Single-line functions don’t need {} or return keyword. 
• Multi-line functions require {} and return.

*/

// Arrow function with no parameter

/* let message = () => {
    console.log("Hii Rahul")
}

message() */



// Arrow function with return type


/* let add = (a: number, b: number): number => {
    return a+b
}

          console.log(add(10,20)) */


let square = (x: number) => x * x; 
           console.log(square(10))