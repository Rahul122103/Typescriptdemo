

let names: string = "Hello, Typescript";


/* console.log(names) */



// Find lenght


/* console.log(names.length) */  // Count everything inside Quotes







// toUpperCase()  and toLowerCase()


/* console.log(names.toUpperCase())
console.log(names.toLowerCase()) */





// charAt()  and indexOf()
/*
What is charAt()?

charAt() is used to get ONE character from a string at a given position (index).

Basic Syntax
string.charAt(index)


*/

/* console.log(names.charAt(9)) */



/*
What is indexOf() (for string)?

indexOf() is used to find the POSITION (index) of a character or word inside a string.


Basic Syntax
string.indexOf(searchValue)


*/

/* console.log(names.indexOf("Type"))

console.log(names.indexOf("T")) */












// subsrtring
/*What is substring()?

substring() is used to extract (take out) a part of a string.

It gives you a new string from the original string.

2️⃣ Basic Syntax
string.substring(startIndex, endIndex)


startIndex → included ✅

endIndex → excluded ❌



*/



/* console.log(names.substring(1, 5))


console.log(names.substring(12, 17)) */

// Final Rule (MEMORIZE)

//To include the last character, always give endIndex = lastIndex + 1








// inlcudes()  = return true or false (boolean)

/* console.log(names.includes("H")); */


// Start Searching from a Specific Index
// Example

/* console.log(names.includes("H", 0))
console.log(names.includes("H",1)) */

//Case-Sensitive ⚠️
/* console.log(names.includes("h")); // false */










// startswith()
/*
1️⃣ What is startsWith()?

startsWith() checks whether a string STARTS with a given character or word.

It returns:

true → if string starts with it

false → if it does not

2️⃣ Basic Syntax
string.startsWith(searchValue)





*/


/* console.log(names.startsWith("Hello"))
console.log(names.startsWith("H"))
console.log(names.startsWith("h"))
console.log(names.startsWith("Typescript")) */






// endswith()

/*
1️⃣ What is endsWith()?

endsWith() checks whether a string ENDS with a given character or word.

It returns:

true → if string ends with it

false → if it does not

2️⃣ Basic Syntax
string.endsWith(searchValue)

*/


/* console.log(names.endsWith("script"))
console.log(names.endsWith("t"))
console.log(names.endsWith("scrip"))
console.log(names.endsWith("Script")) */










// replace()
/*
1️⃣ What is replace()?

replace() is used to change part of a string with another value.

It returns a new string.
Original string is not changed.

2️⃣ Basic Syntax
string.replace(oldValue, newValue)



*/




/* console.log(names.replace("Typescript", "world!"))  // new string 
console.log(names) // orignal string 
 */








// split()
/*
1️⃣ What is split()?

split() is used to break a string into an array.

It splits the string based on a separator or delimeter.

2️⃣ Basic Syntax
string.split(separator)


separator → where to cut the string

Result → array of strings

and not changed the original string 


*/


// seperated based on space

/* 
let message: string = "Hello, Rahul"


let arr: string[] = message.split(" ")
console.log(arr) */




// sepeared based on ,

/* let text = "red,green,blue";

let seperated = text.split(",");

console.log(seperated)
console.log(text)   // not changed the original value

console.log(seperated[0])  // print the value of array 
console.log(seperated[2]) */




// Split every charated with Empty string ""


/* let student: string = "Rahul Raj " 

let A = student.split("")  // it split the spaces also 
 
console.log(A) */







/* 
// trim() = It will start from start and end 
let greeting: string = "     Hello Im Rahul        "

console.log(greeting.trim())


// trimStart() = trim from start

console.log(greeting.trimStart())


//trimEnd()  = trim from end

 
console.log(greeting.trimEnd()) */








// concat()
/*
1️⃣ What is concat()?

concat() is used to JOIN two or more strings together.

It creates a new string.
Original strings are not changed.

2️⃣ Basic Syntax
string1.concat(string2)


*/

/* let str1: string = "Rahul";
let str2: string = "Raj workig as software tester"
let str3: string = "from gurgaon"



// Example1

console.log(str1.concat(str2))


// example 2

console.log(str1.concat(str2, str3))  // same working 
console.log(str1.concat(str2).concat(str3))  // same  working




// example 3

console.log(str1+str2)  // + perform same fucntion but not required  */






// multilines string

let textmessage = `Hello
     Welcome to
TypeScript`;

console.log(textmessage)







