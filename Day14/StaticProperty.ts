/*
1️⃣ Why do we NEED static? (Main reason)

We need static when something is COMMON for all objects and does not belong to any single object.



4️⃣ Purpose of static (Very clear)
We use static when:

Data is shared

Data is global to the class

Data does NOT change per object

Function does NOT need object data


🧠 Memory line (lock this in)

If it belongs to everyone → static
If it belongs to each object → non-static


1️⃣ What does static mean? (Core idea)

static means “belongs to the class, not to the object.”


Static variable / method

Belongs to class itself

Accessed using class name





4. Static properties and methods
    // 1) static properties/methods are common/shared across all the objects
   // 2) static properties/methods can be accessed through class name directly
    // 3) static properties /methods can be modified using class
    //4) we cannot use 'this' for static properties , instead we can use class name.




*/