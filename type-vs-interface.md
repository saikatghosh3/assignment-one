Core Difference Between Interface and Type aliases. 

Introduction: TypeScript has two ways of defining structures of data  one is type aliases and the other is interfaces.
Both are used for describing object properties and type safety. It may seem similar but they have some differences. 
 A proper understanding can help developers to use them correctly. 

Difference: 
An interface is mainly used to describe the structure of an object. 
ex: interface User {
    name: string;
    age: number;
}
const user: User = {
    name: "saikat",
    age: 25, 
}


Type aliases describe the same object but it supports more than one structure.We can define  union types, tuples. 

type User = {
  name: string;
  age: number;
};

type Status = "active" | "inactive";
type ID = string | number;

One of the major differences is merging. for interface if it is declared with the same name , they are automatically combined. 
interface User {
  name: string;
}

interface User {
  email: string;
}
In this way it contains two properties and  it is merged automatically.On the other hand if a type alias is declared with same name, it will cause an error. 
Interfaces use extends to access the parent class, while type aliases commonly use intersection.
Another difference is syntax . interfaces use  no = sign(equal sign) . While type aliases  use = sign(equal sign)

interface User {
  email: string;
}
type User = {
  phone: string;
}



Conclusion:
It is better to use interface for defining object structure that may need merging and type aliases while  working with unions, tuples or complex type combination. So consistency across the project is more important than choosing one everywhere. 