// Inheritance in TypeScript
//• Inheritance allows a class (child) to acquire properties and methods from another class (parent).
// • Use the extends keyword.

/*2️⃣ Why do we need Inheritance?

Because:

It avoids code duplication

It promotes reusability

It keeps code organized



*/

/*
1️⃣ What is Method Overriding? (Core idea)

Method overriding means the child class provides its own version of a method that already exists in the parent class.

Same method name

Same parameters

Parent method is replaced by child method



*/


// Parent Class
class Cars{
    name: string;
    color: string;

    constructor(name: string, color: string) {
        this.name = name;
        this.color = color;
    }
    displaycarinfo() {
    
        console.log("Car name is :", this.name)
        console.log("color is :",this.color)
    }
    
    start() {
        console.log("Car is start now ")
    }

    stop() {
        console.log("Car is stopped now ")
    }



}

// Child Class

class Honda extends Cars {
    year: string;

    constructor(name: string, color: string,year: string,) {
        super(name,color)  // must call the parent constructor , and it must be 1st
        this.year = year;
    }
// Override method 
    start() {
        console.log("Honda is start now ")
    }

    hondainfo() {
        
        console.log(`${this.color},${this.name},${this.year}`)
    }



}


let h1 = new Honda("Honda", "Red", "2001 model")

// Call parent varaibles each using child hi ( child object refrence)

console.log(h1.name)
console.log(h1.color)

// call parent methods

h1.displaycarinfo()
h1.stop()

// call override method - it will print latest value means child method

h1.start()


// call honda object's  method

h1.hondainfo()








/* 1 scenario 
let h1 = new Honda("Honda", "Red", "2001 model")
here h1 is refrence variable  of created object Honda means object type of h1 is Honds 

suppose if varaible type is Car and Object is Honda 

in that case which is mapped between parent and child they can be access by parent class variable 
which is not mapped they can not be access

lets see example 


*/

console.log("New Data ")

let c1: Cars = new Honda("Honda", "Black", "2002 model")

// Print parent class properties  and methods - because these common in Honda also

// properties 
console.log(c1.color)
console.log(c1.name)

// Method

c1.displaycarinfo()
c1.stop()


// override method - it will print honda methods becuase its latest value

c1.start()



// Access method which is not common between them

// c1.hondainfo() //  it gives erroe "Property 'hondainfo' does not exist on type 'Cars'"