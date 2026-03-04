/* 5. continue Statement 
The continue statement skips the current iteration and moves to the next one. 
Syntax: 
for (initialization; condition; increment/decrement) { 
    if (someCondition) { 
        continue; 
    } 
    // Code to execute 
}  */


    // print 1 to 10 , but continue when value is 5
    

for (let m: number = 1; m <= 10; m++){

    if (m == 5) {
        continue;
    }
    
    console.log(m)
}