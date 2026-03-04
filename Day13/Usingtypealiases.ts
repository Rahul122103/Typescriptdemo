//3. Using type aliases (TS)
// with type keword we declare the type of varaible and function and then we can use in different objects



type Product = {

    bookname: string,
    bookauthor: string
    bookreview: ()=> void
    
}


// use this Type in different object


let Book1: Product = {
    
    bookname: "Harry Poter",
    bookauthor: "Rahul",
    bookreview: function () {
        console.log(`${this.bookname}, this book is written by ${this.bookauthor}`)
    }
}




let Book2: Product = {
    
    bookname: "Two states",
    bookauthor: "Chetan Bhagat",
    bookreview: function () {
        console.log(`${this.bookname}, this book is written by ${this.bookauthor}`)
    }
}



Book1.bookreview()

Book2.bookreview()




//  Intersection Types:
//Combining multiple types:
/*
type Candidate = Personal & Contact & { 
  getContactInfo: () => string; 
};

*/


type Library = {
    
    libraryname: string,
    totalbooks:number
}



type BuyerDetail = Product & Library & {

    buyername: string
    Hobbies: ()=> void
}


let Booksdata: BuyerDetail = {
    
 bookname: "Harry Poter",
    bookauthor: "Rahul",
    bookreview: function () {
        console.log(`${this.bookname}, this book is written by ${this.bookauthor}`)
    },

    libraryname: " sohna Library",
    totalbooks: 100,
    buyername: "Jyoti",
    Hobbies: function () {
        console.log(`${this.buyername} loves the book ${this.bookname}`)
    }

}


Booksdata.Hobbies()




