function fiboEvenSum(n) {
 let num = 1, sum =[],temp=0;
 let i=1;
 while(i <=n)
 {
     sum = temp+num;
     i++;
 }


  return sum;
}
console.log(fiboEvenSum(10));