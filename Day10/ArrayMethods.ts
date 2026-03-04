

let marks: number[] = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

let students: string[] = ["Rahul", "Rishi", "loki"]


//1. length = length is a attribute not a function

/* console.log(marks.length)
console.log(students.length) */


//2. push()

/* Description: Adds one or more elements to the end of an array. 
Syntax: array.push(element1, element2, ...)
 */
//exmaple
 /* marks.push(3, 4, 5)  // they will add in end of the array(marks )

console.log(marks) 
 */





// 3. pop()
// Description: Removes the last element from an array and returns it.
// Syntax: array.pop()

// Example
/* let removevalue = marks.pop();// it remove last value of array

console.log(removevalue);  // print remove value 
console.log(marks)  // actual array  */



//4. shift()
// Description: Removes the first element from an array and returns it.
// Syntax: array.shift()

// example

/* students.shift();

console.log(students) */



// 5.  unshift()
// Description: Adds one or more elements to the beginning of an array.
// Syntax: array.unshift(element1, element2, ...)

// Example

/* students.unshift("Karan", "Jatin", "kirti")

console.log(students) */





//6.  concat()
// Description: Combines two or more arrays and returns a new array.
// Syntax: array.concat(value1, value2, ...)


/* 1️⃣ What is concat()?

concat() is an array function used to JOIN two or more arrays into a new array.

It does NOT change the original arrays.

🧠 Memory Trick

concat = connect arrays

*/


// example 1

 let a:number[] = [1, 2, 3, 4, 5]
let b: number[] = [10, 11, 12, 13]


/* let m = a.concat(b);

console.log(m)  // new array 
console.log(a) // actual array remain same 
console.log(b) // actual array remain same */


// exmale 2

/* let c = a.concat([10,30],[20,40])   

console.log(c) */


// example 3
// 5️⃣ Concat with Values (Important)

// You can also add single values:


/* let nums = [1, 2];

let result = nums.concat(3, 4);

console.log(result)
 */



// example 4 - Add multiple array


/* let multiplearray = a.concat(b, marks)
   
console.log(multiplearray) */





// slice()

//Description: Extracts a section of an array without modifying the original array.
//Syntax: array.slice(startIndex, endIndex)
//Note: endIndex is exclusive.

/*
One-Line Interview Answer

slice() is an array method used to extract a portion of an array into a new array without modifying the original array.

🧠 Memory Trick

slice = cut a piece (copy only)


*/


let k: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// example1. extract data with give start and end point

/* let extractdata = k.slice(1, 5)

console.log(extractdata) */


// example 2 - Case 1️⃣: start index is undefined

let arr = [10, 20, 30, 40, 50];

/* let result = arr.slice(undefined, 3);
console.log(result) */


// example 3 Case 2️⃣: start index AND end index are undefined

/* let result = arr.slice();  // It return full array 
console.log(result) */




// example 4 - Slice with Negative Index

/* let result1 = arr.slice(-2) // For example, -2 refers to the second to last element of the array.
// It means: take the LAST 2 ELEMENTS,
// not “index −2” like a normal index.

console.log(result1) */


 



// splice()
//Description: Adds or removes elements at any position in the array.
// Syntax: array.splice(start, deleteCount, item1, item2, ...)


/*
One-Line Interview Answer

splice() is an array method used to add, remove, or replace elements in an array by modifying the original array.

🧠 Memory Trick

slice = safe copy
splice = sharp knife (cuts original) 🔪


*/



/* // Example 1 – Remove: 
let fruits = ['apple', 'banana', 'cherry']; 
fruits.splice(1, 1); 
console.log(fruits); // Output: ['apple', 'cherry'] 

// Example 2 – Add: 
fruits.splice(1, 0, 'orange'); 
console.log(fruits); // Output: ['apple', 'orange', 'cherry'] */



/* // Example 3 - 5️⃣ Replace elements

let arry = [10, 20, 30, 40];

arry.splice(1, 2, 99, 88);

/*Meaning:

Start at index 1

Remove 2 elements

Add 99, 88



console.log(arry) */






//  indexOf()

//Description: Returns the index of the first occurrence of a value, or -1 if not found.
//Syntax: array.indexOf(value, fromIndex?)
// indexOf() returns the first index of a given element in an array, or -1 if the element is not found.

// Example 1 - normal way to find index

/* let marks_postion = marks.indexOf(40)
   
let students_postion = students.indexOf("Rahul")


console.log(marks_postion)
console.log(students_postion) */



// example 2 = if value is not present return -1



/* let noelement = marks.indexOf(400)
console.log(noelement) */



// example 3 - Start Searching from a Specific Index

/* let specific_index = [10, 20, 30, 20, 40];

let si= specific_index.indexOf(20, 2);

console.log(si) */
   







//   includes()
// Description: Checks if an array contains a specific value. Returns true or false.
// Syntax: array.includes(value, fromIndex?)



/* let check = students.includes("Rahul");
  console.log(check)
let check1 = students.includes("rahul"); // Case sensitive 

console.log(check1)


let check2 = students.includes("Amar") */



// toString()

// Description: Converts the array to a comma-separated string.
// Syntax: array.toString()

let numbers = [1, 2, 3]; 
console.log(numbers.toString()); // Output: '1,2,3'

console.log(typeof numbers.toString());


// Actually consol print the value(1,2,3) not expression ('1,2,3')

// example

let x: string = "hello"
console.log(x)  // print hello , but expression is "hello"
// toString() returns a string, but console.log() prints the string value without quotation marks.







