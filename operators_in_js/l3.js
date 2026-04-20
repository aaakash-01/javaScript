// Comparison Operators

// Strict Equality("===")

let x="10";
let y=10;
console.log(x===y);//compare datatype & value o/p = false

// loose equality("==")

console.log(x==y);// compare only value  o/p = true

// Logical Operators

// AND (&&)
let alert1 = true;
let alert2 = false;
let alert3 = true;
console.log(alert1 && alert2);
console.log(alert1 && alert3);
console.log(alert2 && alert3);


// OR("||")
let num1 = 0;
let num2 = 1;
let num3 = 0;

console.log(num1 || num2);    // 1
console.log(num2 || num3);    // 1
console.log(num1 || num3);    // 0

// NOT (!)

let alert4  = false;
let alter1 = NaN;
let sum = 23;

console.log(!alert4);
console.log(!alter1);
console.log(!sum);

