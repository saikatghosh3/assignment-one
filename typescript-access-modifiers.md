Access Modifiers in TypeScript OOP

Introduction:
In object-oriented programming, controlling access to class properties and methods is really important. So TypeScript has access modifiers to define where class members can be accessed. They help developers to organize code, protect internal data and make classes easier to maintain. The access modifiers are public, private, protected. Besides TypeScript also provides readonly to prevent property reassignment.

1. public:
It allows a property or method to be accessed from anywhere in the codebase. It is the default access modifier in TypeScript.

class User {
  public name = "Saikat";
}

const user = new User();
console.log(user.name);

2. private:
The private modifier restricts access to the class where the member is declared.
class BankAccount {
  private balance = 5000;

  getBalance() {
    return this.balance;
  }
}
balance can be accessed through the class method, but not directly from an external instance.

3. protected:
We can access it inside the declaring class and subclasses.
class Animal {
  protected sound = "Bark";
}

class Dog extends Animal {
  makeSound() {
    return this.sound;
  }
}
Here the Dog class can access sound because it inherits from Animal.

4. readonly:
It prevents a property from being reassigned after initialization.
class Employee {
  readonly id = 101;
}

const employee = new Employee();
// if we try to assign a value, it will show an error
employee.id = 393;

Conclusion:
Each modifier has a different purpose. Understanding these modifiers helps developers write cleaner and more maintainable TypeScript applications.
