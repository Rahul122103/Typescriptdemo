// forEach()
/*
Defination - Executes a function once for each array element 
(used for iteration). 

Syntex - array.forEach(function(element, index, array){}) 

index and aaray is optional 


One-Line Interview Answer

forEach() is an array method used to execute a function on each element of an array without returning a new array.

🧠 Memory Trick

forEach = for every element, do work

*/


// example1.  print value with index
/* 

let fruits: string[] = ["Apple", "Grapes", "Banana", "Orange", "Kiwi"]

fruits.forEach((value, index) => {
    console.log(index,value)
    


}) */


// Example 2 - print value with UpperCase - anonymus function


/* fruits.forEach(function(value)  {
    console.log(value.toUpperCase())
    


}) */



    // forEach return undefind 

/* let marks: number[] = [1, 2, 3, 4, 5]
    

let result = marks.forEach(function (value): number{
    return value
},
    
)
console.log(result) */







//  map() 
//Description: Creates a new array with the result of a function applied to every element. 
//Syntax: array.map(function(element, index, array) {...})
// index and array are optional
// return should be mandatory - because map function return the array 
// does not impact the original array 




// Example 1 - Return the Square of array[1,2,3,4,5]


let numbers: number[] = [1, 2, 3, 4, 5];


/*  let squaredvalue = numbers.map(function (element) {
    
    return element*element
})
console.log("Square array :", squaredvalue)
console.log("Original array :", numbers)



// Example - Doble the value of Array


let doublevalue= numbers.map((element) => {
    
    return element*2
})

console.log(doublevalue) */








// filters()
/*
What is filter()?

filter() is an array function that creates a NEW array by keeping only the elements that match a condition.

It removes unwanted values

It does not change the original array

Filter rule:
If condition is true → element goes into new array
If condition is false → element is skipped


Basic Syntax
array.filter((value, index, array) => {
  return condition; // true or false
});

Return must be true or false

Memory Trick

filter = decide → true or false

*/



// Example 1 - find even number so we use filter


 /*  let evenenumber =  numbers.filter((num) => {
    
    return num%2==0
  })

console.log(evenenumber)
  
// we can use if condition also 


let evenenumber1 = numbers.filter((num) => {

    if (num % 2 == 0) {
        return true
    } 
        else {
    return false
        }
    
       

    
    
  })

  console.log(evenenumber1) */


// also we can use single statement
/* 
  let evenenumber =  numbers.filter((num) =>num%2==0
  )

console.log(evenenumber)
 */










// reduce()
//Description: Applies a function to reduce the array to a single value (e.g., sum).
//Syntax: array.reduce(function(accumulator, element, index, array), initialValue)

/*
What is reduce()?

reduce() is an array function used to combine all values of an array into ONE single value.

Basic Syntax
array.reduce((accumulator, currentValue) => {
  return newValue;
}, initialValue);



What do these words mean?
Name	          Meaning
accumulator	      stores the result
currentValue	  current array element
initialValue	   starting value



*/

// Example 1= find sum

 /*  let totalsum=   numbers.reduce((total, element) => {
    return total+element 
    
  },0)
      // by default it take initial value 0 if not defind 

  console.log(totalsum) */
  














// some() - Check at least one condition is true and then return true , if condition not matched then return false
  
//Description: Returns true if at least one element passes the test.
//Syntax: array.some(function(element, index, array) {...})



// Example check that atlease 1 even no should be present in array


 /* let haseven = numbers.some((element) => {
    return element % 2 == 0;
 })

 console.log(haseven) */










// every()
 //Description: Returns true if all elements pass the test. 
//Syntax: array.every(function(element, index, array) {...})

/*
What is every()?

every() checks whether ALL elements in the array satisfy a condition.

It returns:

true → if every element matches

false → if any one element fails



Basic Syntax
array.every((value, index, array) => {
  return condition; // true or false
});


*/


/* let numbers1 = [2, 4, 6, 8];
let numbers2 = [1, 4, 6, 8];



let allEven1 = numbers1.every(n => n % 2 == 0);


console.log(allEven1)



let allEven2 = numbers2.every(n => n % 2 == 0);


console.log(allEven2) */






