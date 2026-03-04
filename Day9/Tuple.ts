/*
Tuple – A Special Type of Array 
A tuple is a fixed-length array where each element has a specific type. 
It helps in storing multiple fields of different data types together.


1️⃣ What is a Tuple? (Simple definition)

A tuple is a special array where the position, number, and type of values are fixed.

*/


let person: number[] = [1, 2, 3, 4]  // we can store multiple value


let total: [number] = [1];// only 1 value can stored

let totalmarks: [number, number] = [1, 2] // only 2 value can stored


let mixnumber: [string, number] = ["rahul", 2]   // onlyt 2 value and we can not store like this [2,"rahul"]


// console.log(mixnumber[0])


// Tuple array


let studentsdata: [string, number][] = [["Rahul", 20], ["Jatin", 30]]


console.log(studentsdata[1])

let arr1: [string, number] = ["Jatin", 30]
console.log(arr1[0])