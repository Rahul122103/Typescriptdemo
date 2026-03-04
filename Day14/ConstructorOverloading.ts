/*
PART 1️⃣ — What is Overloading?
1️⃣ Meaning of Overloading (core idea)

Overloading means using the same name for a function, but with different inputs (parameters).

Same name ✅
Different parameters ✅

2️⃣ Why do we need Overloading?

Because:

The work is similar

Only input changes

Code becomes clean and readable


*/



/*

3️⃣ Function Overloading in TypeScript (IMPORTANT)

In TypeScript:

We write multiple function signatures

But only ONE implementation



*/


/*
PART 2️⃣ — Constructor Overloading
1️⃣ What is Constructor Overloading?

Constructor overloading means creating objects in different ways using the same class name but different constructor parameters.

2️⃣ Important TypeScript rule ⚠️

TypeScript allows only ONE constructor implementation.

So how do we overload?

👉 By using:

Multiple constructor signatures

One constructor body

Optional parameters

*/


class StudentA {
  

  constructor(a: number,b:number);
 constructor(a: number,b:number,c:number);

    constructor(a: number,b:number,c?:number) {
      
        if (c !== undefined) {
            console.log("Sum of 3 variables:",a+b+c)
        }
        else {
            console.log("sum of two variables :",a+b)
        }
    
    }
    
    
    //Method overloading

    add(a:number,b:number):number;
    add(a:number,b:number,c:number):number;

    add(a:number,b:number,c?:number):number
    {
        if(c!==undefined)
        {
            return a+b+c;   
        }
        return a+b;
    }

}


let cl1 = new StudentA(10, 20)
let cl2 = new StudentA(20, 20, 30)




console.log(cl1.add(5, 3))
console.log(cl2.add(3,4,5))

