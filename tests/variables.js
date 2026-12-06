//swapping of two numbers
let a = 13;
let b= 17;
console.log("Before Swapping 'A' Value :" +a);
console.log("Before Swapping 'B' Value:" +b);
let c = a+b;
console.log("Sum  of A + B = "+ c);
a = c-a;
b = c-b;
console.log("After swapiing 'A' value :" + a);
console.log("After swapping 'B' value :"+b);
// findng whether the string is a pallindrome or not.
let d ="Romeo";
let e = d.length;
console.log("length of string "+ d +" -"+e);
let s ="";
for(let i=e;i>=0;i--)
{
   s = s +d.charAt(i);

}
console.log("Reverse of a string :"+s);
if(d==s)
{
   console.log("Pallindrome");
}
else
{
   console.log("not a pallindrome");
}
// finding prime number using loops and conditional statements.
let count=0;
for( let i=1;i<=a;i++)
{
   if(a%i==0)
   {
      count++;
   }
}
if(count ==2)
{
   console.log("prime number");
}
else
{
   console.log("Not a prime");
}
// function
function fact(a)
{
   if (a===0 || a===1)
   {
      return 1;
   }
   return a*fact(a-1);
}
console.log("factorial of 5 - "+fact(5));
// Loops
let k =d.toLowerCase();
for(let i=0;i<k.length;i++)
{
   let f = k.charAt(i);
   if ("aeiou".includes(f)) {
        console.log("vowels are :" +f);
}
}
// Arrow Function
const multiply = (a,b) => {
   return a*b;
}
console.log(multiply(20,50));
// arrays
const arr = ["ranga",25,30.5];
console.log(arr);
const mark = [250,360,150];
const result = [...mark,560,140];
console.log(result);
// sending values using spread operator.
function add(...numbers)
{
   let total =0;
   for (const number of numbers)
   {
      total+=number;
   }
   return total;
}
console.log(add(10,20));
console.log(add(20,50,60));
// perform operation using array methods.
const arr4=[1,2,3,4];
arr4.push(23);
arr4.unshift(24);
arr4.shift(21);
console.log(arr4);
// Objects
let user = {
   name1: "yuva",
   age1 : 25 

};
console.log(user.name1);
console.log(user.age1);
// CallBack function
 function mainFun(callback)
 {
    console.log("main funcition");
    callback();
 }
 function callbackFun()
 {
   console.log("callback function");
 }
 mainFun(callbackFun);
 // to sort and Find MInimum an Maximun of an array
let temp =0;
 let sort = (arr)=>
 {
   for(let i=0;i<arr.length;i++)
   {
      for(let j=i+1;j<arr.length;j++)
      {
        if(arr[i]>arr[j])
       {
         temp = arr[i];
         arr[i] = arr[j];
         arr[j] = temp;

      }
    }
   }
   console.log("sorted array :"+arr);
   console.log("Maximun number :"+arr[arr.length-1]);
   console.log("Minimum number :" +arr[0]);
 }
  let arr1 = [20,58,89,73,69];
 sort(arr1);
 