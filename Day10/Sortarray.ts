

let num: number[] = [100, 30, 15, 300, 170, 370]

let sortnumber: number[] = num.sort((a,b)=> a-b)
console.log(sortnumber)
  
console.log(num)



// sort() function used in array

/*
for numbers 

First, lock the BASE RULE (never changes)

When sort() compares two values:

Returned value	Meaning
Negative	first argument comes first
Positive	second argument comes first
Zero	no change


-> a-b  return the array in ascending 
-> b-a return array in descending 

exampme =>    num.sort((a,b)=>a-b) // expression




// how to do with string 

names.sort() // bu default it return array in ascending 

for descending => names.sort((a,b)=> b.localcompare(a))



*/