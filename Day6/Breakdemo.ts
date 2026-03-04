/* The break statement stops the loop immediately when a condition is met. 
Syntax: 
for (initialization; condition; increment/decrement) { 
    if (someCondition) { 
        break; 
    } 
    // Code to execute 
}  */



// print 1 to 10 , but break when value is 5
    

for (let m: number = 1; m <= 10; m++){

    if (m == 5) {
        break;
    }
    
    console.log(m)
}