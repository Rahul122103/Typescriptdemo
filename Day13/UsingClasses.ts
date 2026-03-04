/*
4. Using Classes (JS/TS) 
Blueprint for creating multiple objects with same structure and behavior.


What is a Class? (Very simple)

A class is a blueprint (design) used to create objects.



Why do we need a Class?

Without class:

.You create objects one by one

.Code gets repeated

With class:

.Write structure once

.Create many similar objects easily




*/




// Without constructor


/* class Student {
  name: string;
  age: number;
}

let s1 = new Student();
s1.name = "Rahul";   // without constructor we assign value here using object 
s1.age = 20;


console.log(s1.age)
console.log(s1.name) */






// With Constructor
/* 
class Student {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age

        console.log("Hello Rahul") // It is run automatically we are not calling it in Object Creation 


    }
}

let s1 = new Student("Rahul", 20);
console.log(s1.age)
console.log(s1.name)



let s2 = new Student("Aman", 22);
console.log(s2.age)
console.log(s2.name) */



// properties of a constructor

/*
1. Constructor name is fixed //  constructor() { }
2. 2️⃣ Constructor runs automatically
2.1 You did not call the constructor

It ran automatically when the object was created

👉 This happens because of the new keyword


3. Constructor is called only once per object
3.1 Constructor runs once for s1

Constructor runs once for s2

Each object gets its own constructor call.




4. Constructor is used to initialize variables
4.1 Sets initial values

Makes object ready to use


5. Constructor does not return anything


6. Constructor does not return anything

7. Only one constructor per class (TypeScript rule)

8. Constructor can have parameters



*/







// Class with variable + constructor + Methods

/*
Important points:

❌ No function keyword

❌ No arrow =>

✅ Just method name + ()


*/




class Student {
  // variables
  name: string;
  age: number;

  // constructor
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  // method with void (no return)
  showDetails(): void {
    console.log("Name:", this.name);
    console.log("Age:", this.age);
  }

  // method with return
  isAdult(): boolean {
    return this.age >= 18;
  }
}



let person1 = new Student("Rahul", 20)

person1.showDetails()

console.log(person1.isAdult())


