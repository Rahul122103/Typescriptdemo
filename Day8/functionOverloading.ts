/*

1️⃣ What is Function Overloading? 

Function overloading means:
One function name, but it can work with different types or different parameters or different return type 

Same name ➜ different ways to call it.


Basic Rules for Function Overloading 
1. Define Overload Signatures: List all possible ways the function can be called. 
2. Single Implementation Signature: There must be one actual function 
implementation that handles all cases. 
3. Ensure Compatibility: The implementation must be compatible with all overload 
signatures.

*/



// Example 1  Overloading with Different Parameter Types


/* function display(value: string): string;
function display(value: number): string;
function display(value: boolean): string;

function display(value: string | number | boolean): string{
    
    return `value of ${value}`
}


console.log(display("Rahul"))

console.log(display(100));        
console.log(display("Hello"));   
console.log(display(true));  */




// 2️. Overloading with Different Number of Parameters

/* function add(a: number, b: number): number;
function add(a: number, b: number, c: number): number;


function add(a: number, b: number, c?: number):number {
    
    if (c !== undefined) {
        return a+b+c
    }
    else {
        return a+b
    }
}


console.log(add(10, 20))

console.log(add(20, 20, 60))

 */




// Example 3 - 3️. Overloading with Different Return Types

function inputdisplay(a: number): number;
function inputdisplay(a: string): string;

function inputdisplay(a: number | string): number | string{
    
    if (typeof a==="number") {
        return a*5
    }

    else  {
        return a.toUpperCase()
    }
}

console.log(inputdisplay("RAHUL"));

console.log(inputdisplay(5))

