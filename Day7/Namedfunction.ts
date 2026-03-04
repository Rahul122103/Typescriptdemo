/*
A named function has a specific name and can be reused multiple times in the code. 
Syntax 
function functionName(parameters): returnType { 
  // function body 
} 
*/


// Without return means Void function


/* function messagedisplays(): void{
    console.log("Hii Rahul , I Am a QA Automation Engineer")
}
messagedisplays(); */


// function with Return Type

/* function Addition(a: number, b: number):number{
  
  return a + b;
}


let res: number = Addition(30, 20);
  
console.log(res); */



// function with rest parameter

/*

2️⃣ What is a Rest Parameter?

Rest parameter allows a function to accept ANY NUMBER of arguments.

Instead of fixed parameters, you can pass many values.

3️⃣ Syntax of Rest Parameter (VERY IMPORTANT)
...parameterName: type[]


... → rest operator

Always an array

Must be the last parameter




*/


/* function plus(...n:number[]): number{
  
  return n.length;

}

console.log(plus(1)) */


/* function joinNames(...names: string[]): void {

 for (let name of names) {
    console.log(name);
  }
}
joinNames("Rahul", "Amit", "Neha"); */




// optional parameter


/* function additionalab(a: number, b?: number): number {
  
  if (b !== undefined) {
    return a + b
  }
  else
    return a;
  
}

console.log(additionalab(10))

console.log(additionalab(10,20)) */




/* function details(name: string, age?: number): void{
  
  console.log(name)
  console.log(age);
}


details("Rahul", 10);
details("Rani"); */





// default parameter
/*

1️⃣ What is a Default Parameter?

A default parameter is a parameter that already has a value if no argument is passed.

So the function still works without that argument.





*/

/* function add(a: number, b: number = 0): number {
  return a + b;
}


console.log(add(10))
console.log(add(10,20)) */




