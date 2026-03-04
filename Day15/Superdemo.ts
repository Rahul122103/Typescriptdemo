/*
super() - used to call the parent constructor 
super - used to call the parent method 

but super can not be used to access the parent properties ( means variables)

*/


class Parents{

    constructor() {
        console.log("Parent constructor called ")
    }

    show() {
        console.log("this shows is belongs to Parent")
    }
}


class child extends Parents{

    constructor() {
        super() // it will call the parent constructor  this should be declared 1st then other things 
        console.log("Child contructor is called now ")
    }

    show() {
        super.show() // this will parent method
        
        console.log("this shows is belongs to child")
    }

    movies() {
        super.show()  // this will call paret method
    }
}




let ch1 = new child()
ch1.show()
ch1.movies()