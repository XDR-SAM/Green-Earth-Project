# JavaScript Questions

## 1. var vs let vs const

**var**: Function-scoped, can be redeclared, hoisted but undefined until assigned
```js
var name = "John"; // Can be changed later
```

**let**: Block-scoped, can't be redeclared in same scope, not hoisted
```js
let age = 25; // Can be changed later
```

**const**: Block-scoped, can't be redeclared or reassigned, not hoisted
```js
const PI = 3.14; // Cannot be changed
```

## 2. map() vs forEach() vs filter()

**forEach()**: Executes function for each element, returns nothing
```js
arr.forEach(item => console.log(item)); // Just does something
```

**map()**: Creates new array by transforming each element
```js
const doubled = arr.map(x => x * 2); // Returns new array
```

**filter()**: Creates new array with elements that pass a test
```js
const evens = arr.filter(x => x % 2 === 0); // Returns filtered array
```

## 3. Arrow Functions (ES6)

Shorter syntax for writing functions:

```js
// Old way
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// Single parameter (parentheses optional)
const square = x => x * x;

// No parameters
const greet = () => "Hello!";
```

## 4. Destructuring Assignment (ES6)

Extract values from arrays/objects into variables:

**Array destructuring:**
```js
const [first, second] = [1, 2, 3]; // first=1, second=2
```

**Object destructuring:**
```js
const {name, age} = {name: "John", age: 30}; // name="John", age=30
```

## 5. Template Literals (ES6)

Use backticks for string interpolation instead of concatenation:

**Old way (concatenation):**
```js
const message = "Hello " + name + ", you are " + age + " years old";
```

**Template literals:**
```js
const message = `Hello ${name}, you are ${age} years old`;
```

**Benefits:** Multi-line strings, embedded expressions, cleaner syntax