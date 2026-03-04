// Array function - How to use array in Function



// check the value present in array or not



/* let arr: number[] = [10, 20, 30, 40, 50]



function searchelement(value: number, marks: number[]): boolean
{
     
    // we to check every value to so we have to use for loop

    for (let i = 0; i < marks.length; i++){

        if (value === marks[i]) {
            return true
        }
    }
 return false;

}

 
console.log(searchelement(0,arr)) */




// Example: Capitalizing Words in an Array
// rahul => RAHUL this is what we want



function Uppercase(name: string[]): string[]{
    
    let students:string[]=[]

    for (let i = 0; i < name.length; i++){
        
        students[i] = name[i].toUpperCase();
         
    }
     return students
   
}

let words: string[] = ["hello", "world", "typescript"];
console.log(Uppercase(words))

