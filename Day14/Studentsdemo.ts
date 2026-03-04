// Here we study read only property and Optional property



class Students{

    // firts declare variable

    readonly name: string;
    age?: number;
    standard: string;
     static schoolname: string = "KVS school";  // static should not be goes in construnctor becuase belong to class 
    studentid: number;

// now initilize the value of variable ( declared variable) with the help of constructor 
    constructor(name: string, standard: string, studentid: number,age?: number,) {
        
        // this refers to object
        // value from objects given values goes in constructors becuase contructor run first when object is created
        // then value assign to object variables and this referes to object 
        // suppose object is s1 , and value is 20 so it would be s1.name =20 in behind 
        
        this.name = name;
        this.age = age;
        this.standard = standard;
       
        this.studentid = studentid;

    }



        displayinfo():void{

            console.log(" student name is :", this.name);

            if (this.age) {

                console.log(" student age is :", this.age);
            }
            /* else {
                console.log(" student age is not present ")
            } */
            console.log(" student class is  :", this.standard);
            console.log(" student id is :", this.studentid);

            console.log(" student school name is :", Students.schoolname);

            
            



    }
    
    static schholnameupdate(sname: string) {
        Students.schoolname = sname;
        
    }



}
    


// Create object

let s1 = new Students("Rahul", "10th", 101)
//s1.name = "Karan" // can not assign because it is read only property 
s1.displayinfo()
let s2 = new Students("Monu", "11th", 102, 26)
s2.displayinfo()



Students.schoolname = "JNV school";
s1.displayinfo()
s2.displayinfo()





