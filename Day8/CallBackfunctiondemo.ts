/*
Callback Functions 
 
A callback function is a function that is passed as an argument to another function and gets 
executed later. 
 
Why Use Callback Functions? 
• Useful when you want a function to execute only after another function completes. 
• Common in asynchronous operations like API calls, file handling, or event handling.





*/



function greetname(name: string, callback: (message: string) => void) {
    
    console.log(name)


    callback("Please login to Application ")
}


// CallBack function


function showmessage(message:string) {
    console.log(message)
}


greetname("Rahul",showmessage)


