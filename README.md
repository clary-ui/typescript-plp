# typescript-plp
plp for cs 330

# PLP for CS 330

## Table of Contents

**PLP 1**
- [History](#history)
- [Getting Started](#getting-started)

**PLP 2**
- [Naming Conventions](#naming-conventions)
- [Reserved Words](#reserved-words)
- [More on Data Types](#more-on-data-types)

**PLP 3**
- [If/Else, Switch, Logical Operators](#ifelse-switch-logical-operators)

**PLP 4**
- [Functions](#functions)

**PLP 5**
- [Classes and Inheritance](#classes-and-inheritance)

**Sources**
- Sources

---

# History 
TypeScript was created by Anders Hejlsberg and released by Microsoft in 2012. It works with JavaScript, so it is most commonly used for websites and applications, but it can do anything JavaScript can do. It was created to add types to JavaScript and to help programmers catch errors earlier. TypeScript is ultimately compiled into JavaScript and run as JavaScript after it is checked. The base of what I'm learning will be JavaScript, which I will use a lot of W3Schools for (https://www.w3schools.com/js/default.asp). From there, I will use the TypeScript Handbook (https://www.typescriptlang.org/docs/handbook/?utm_source=chatgpt.com) and more W3Schools (https://www.w3schools.com/typescript/index.php).

# Getting Started 
To set up TypeScript, you'll first need to install Node.js. It does not have a set programming environment. I will be using VS Code, which is a common option. Once you have Node.js and an environment, TypeScript can be installed in the command prompt with "npm install -g typescript". When you're ready to run your code, you will open the terminal, type "tsc " and then your file name. In your VS Code folder, a new file will appear with your code translated into JavaScript. You will then type "node " with the name of your .js file, and your code will run. You can add single-line comments to your code by starting with "//" and multi-line comments by starting with "/\*" and ending with  "*\/".

Here is Hello World: [HelloWorld.ts](https://github.com/clary-ui/typescript-plp/blob/main/HelloWorld.ts)


# Naming Conventions
TypeScript (like JavaScript) is case-sensitive. Any change in case creates a different identifier. Variable names can contain letters, numbers, underscores, and dollar signs, but cannot begin with a number. Variable names also cannot be reserved words. Community standards favor camel case.

# Reserved Words 
JavaScript has keywords and reserved words. Common examples include let, const, if, function, and return. These words serve set purposes and cannot be used as variable names. JavaScript has 35 words that cannot be used as identifiers anywhere in the language. There are also context-dependent reserved words, so the total counts can vary.

TypeScript also adds keywords for its type system, such as interface and type. The exact number of keywords depends on the language version and whether contextual and future reserved words are included, so there is also not one clear count. TypeScript more heavily restricts the use of contextual and future reserved words for naming. 

# More on Data Types

TypeScript is a statically typed language. The compiler checks types before the program runs. JavaScript is dynamically typed and types of values are determined at runtime. TypeScript is ultimately always compiled into JavaScript, so its type annotations do not remain in the resulting code.

TypeScript has stricter type checking than JavaScript and is considered strongly typed. JavaScript allows implicit type conversions in some operations. TypeScript catches many type errors before execution but still allows valid JavaScript operations when compiled.

In TypeScript, some variables are mutable while others are immutable. TypeScript uses let, const, and var to declare variables with different reassignment rules. Variables declared with let and var can be reassigned, while const variables cannot be reassigned after initialization. However, objects and arrays declared with const can still have their contents changed.

TypeScript uses JavaScript's operators, including arithmetic operators such as +, -, *, and /, comparison operators such as ==, === and !==, and logical operators such as &&, ||, and !. Strings can be combined using +, arrays can be accessed using indexes and modified with methods, and objects allow properties to be accessed and changed. TypeScript checks whether many operations are compatible with the types involved.

Mixed-type operations are allowed. JavaScript allows some operations between different types through implicit conversion. For example, "5" + 6 produces the string "56", while "5" - 6 produces the number -1. TypeScript follows these JavaScript rules for valid operations but checks type compatibility before execution. It also supports explicit conversions using functions such as Number() and String().

TypeScript checks identifiers, declarations, and type compatibility during compilation. JavaScript establishes variable bindings and performs operations at runtime. Operators have defined rules, but their behavior can depend on the values involved. For example, + performs arithmetic addition with numbers and string concatenation when a string is involved.

TypeScript supports both explicit typing and type inference. Programmers can explicitly declare a type or let TypeScript infer the type from an assigned value. JavaScript does not use TypeScript's type annotations and determines value types at runtime.

Here are Data Types Code Examples: [dataTypes.ts](https://github.com/clary-ui/typescript-plp/blob/main/dataTypes.ts)


# If/Else, Switch, Logical Operators

TypeScript uses 'true' and 'false' as its boolean values. They are lowercase and work with comparison operators such as '==', '===', '!=', '>', and '<'. TypeScript supports 'if', 'if/else', and 'if/else if/else' statements. It does not have a separate 'elif', 'elseif', or 'unless' keyword. Instead, it uses 'else if'. '? :' can also be used as a shorter alternative to a simple if/else statement.

TypeScript uses curly braces '{ }' to define code blocks under conditional statements. Although braces are optional for some single-line statements, they are recommended for readability. TypeScript also follows JavaScript's dangling else rule. When an 'else' could belong to multiple nested 'if' statements, it always belongs to the closest preceding 'if' that does not already have an 'else'. Using curly braces helps prevent confusion.

TypeScript supports three main logical operators: '&&' (AND), '||' (OR), and '!' (NOT). AND requires both conditions to be true, OR requires at least one to be true, and NOT reverses a Boolean value. TypeScript also supports short-circuit evaluation. With AND, if the first condition is false, the second is skipped. With OR, if the first condition is true, the second is skipped. This prevents unnecessary operations and can help avoid errors when checking values before using them.

TypeScript supports 'switch' statements, which compare one value against multiple possible cases. A 'default' case can be included to run when none of the other cases match. Switch statements use strict equality ('==='), so both the value and type must match.

The 'break' keyword is generally used after each case to exit the switch statement. Without it, the program continues into the following cases, even if they do not match. This is called fall-through. The final case does not require a break. The 'continue' keyword does not evaluate other switch cases. It is used with loops to skip to the next iteration. However, a switch inside a loop can use 'continue' to move to the next loop iteration.

Here are If/Else, Switch, Logical Operators Code Examples: [IfElseSwitchLogicalOperators.ts](https://github.com/clary-ui/typescript-plp/blob/main/dataTypes.ts)


# Functions

TypeScript supports functions that accept parameters and return values. A function can take two numbers, multiply them, and return the result. The 'function' keyword is used to declare a function, and 'return' sends the result back to where the function was called. Type annotations can specify that the parameters and return value must be numbers.

TypeScript supports recursive functions, which are functions that call themselves. A factorial function is one common example. It multiplies a number by the factorial of the number immediately before it. A base case is required to stop the function from calling itself indefinitely. For example, the factorial of 1 is 1, which gives the recursion a stopping point.

TypeScript normally returns one value from a function at a time. However, it can return multiple values together using an array or tuple. A tuple is an array with a defined number of elements and types. For example, a function can accept a string, split it into two smaller strings, and return both strings together in a tuple.

TypeScript allows programmers to call functions and store their returned values in variables. These variables can then be used in other calculations or printed to the console. The variable's type can be inferred from the function's return type, or it can be declared explicitly. This is similar to Java, where a method's returned value can be assigned to a variable.

TypeScript uses pass-by-value when passing arguments to functions. This can be tested by passing a variable into a function and changing the parameter inside the function. If the original variable does not change, the value was passed by value. Objects and arrays work slightly differently because their references are passed by value. This means a function can modify the contents of an object or array, but assigning the parameter to a completely different object will not change the original variable. 


Here are Functions Code Examples: [Functions.ts](https://github.com/clary-ui/typescript-plp/blob/main/functions.ts) 

# Classes and Inheritance

TypeScript supports objects, which store related information together using properties and methods. Objects can be created directly using curly braces or through classes. TypeScript also supports interfaces, which define the expected properties and methods an object should have. Object and property names are case-sensitive. Community conventions generally favor PascalCase for class and interface names, camelCase for object properties, variables, and functions, and descriptive names that explain their purpose.

TypeScript supports methods that provide information about objects. The 'toString()' method converts an object into a string representation. However, the default version does not automatically display all of an object's properties in a readable format. Programmers can override 'toString()' in a class to provide their own output. TypeScript also supports methods such as 'valueOf()', which returns an object's primitive value when applicable. These methods come from JavaScript's built-in Object prototype.

TypeScript supports inheritance through classes using the 'extends' keyword. A child class inherits the properties and methods of its parent class and can add new ones or override existing methods. The 'super' keyword allows a child class to call methods or the constructor of its parent class. TypeScript does not support multiple class inheritance, meaning a class can only extend one parent class. However, it supports implementing multiple interfaces and using mixins to combine functionality from different classes.

TypeScript supports method overriding and function overloading. Method overriding happens when a child class provides its own implementation of a method inherited from its parent. When a method with the same name is called on an object, TypeScript uses the implementation belonging to that object's actual class. TypeScript also supports function and method overloading through multiple function signatures followed by one implementation. Unlike some other languages, TypeScript does not allow multiple separate method implementations with the same name inside one class. Instead, one implementation must handle the different parameter combinations.

TypeScript also supports access modifiers that control how class properties and methods can be accessed. The 'public' modifier allows access from anywhere, 'private' restricts access to the class itself, and 'protected' allows access within the class and its child classes. TypeScript also supports 'readonly' properties, which cannot be reassigned after initialization. Another important feature is that TypeScript uses structural typing. This means that objects are generally considered compatible based on whether they have the required properties and types, rather than requiring them to come from the same class. Interfaces and type aliases can be used to describe object structures without requiring a class.


Here are Classes and Inheritance Code Examples: [classInheritance.ts](https://github.com/clary-ui/typescript-plp/blob/main/classInheritance.ts)
