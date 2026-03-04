/*
Array - to store multiple or Group of value we use arrray 


An array in TypeScript is a special type of variable that can store multiple values. These values can be 
of the same type or a combination of different types.
*/


// How to Declare

// let namelist: string[] = [];  // Only declaration

//console.log(namelist)

// now initilize value - Initialization

// initilize value through indexes

/* namelist[0] = "Rahul"
namelist[1] = "Loki"
namelist[2] = "Rishi"

console.log(namelist) */


// Example 2 - Declaration + Initialization

/* let college: string[] = ["IIT","NIT","DU","MDU","KM","GD"]


console.log(college)
console.log(college[1])  // print only 1 value  */



// Example 3 - Generic way to declare and Initialize Array


let marks: Array<number> = [20, 30, 40, 70];  // number

let names: Array<string> = ["Rahul", "Rishi", "Loki"] // string data

let data: Array<string | number> = ["Rahul", 22, "loki", 30]

let mixdata: Array<any> = ["Rahul", "Age 22", true, 30]



// Now Print all the value of array

// for loop - Traditio and classic method - Though indexes we print the value

// console.log(marks.length)  // it give total value stored in array

/*  for (let i = 0; i < marks.length; i++){
    
    console.log(marks[i])  // here we use index 
}  */


    
// for in loop - data fetch throgh indexes

/* for (let i in names) {
    
     console.log(names[i])    // here using means getch data with index 
}
 */



// for of loop - data fetch without indexes


for (let value of mixdata) {
    
    console.log(value)    // here index method not used because we fetched data directly (value act as variable here not index)
}
