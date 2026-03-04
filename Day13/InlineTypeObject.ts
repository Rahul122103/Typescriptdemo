/*
2. Inline Type Object (TS) 
Here, we define the structure while creating the object.

means here first we define the Type of variable , what kind of data it can store 
and declare the function 



Remember two this 
1. at a time of declaration only arrow function is used  , because if we use function keyword then it will through an error 
2. At a time of implemention use function keyword for method  because in  arrow function this keyword is not allowed it give error 
*/


let student: {
    
    name: string,
    age: number,

    marks: () => void
    attendence: ()=> string
} = {
    
    name: "Rahul",
    age: 24,
    marks: function () {
        console.log(`marks of ${this.name} is 70`)
    },
    attendence: function () {
        
        return `total attendence of ${this.name} is full`
    }
}




student.marks();

console.log(student.attendence())



// drawback 
// for every Object we have to decide Type 
