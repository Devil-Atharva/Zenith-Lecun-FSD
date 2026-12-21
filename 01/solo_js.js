// const car = {
//     brand: "Brabus",
//     model: "Bodo",
//     year: "2025"
// }

// console.log (car.model)
// car.year = 2026
// delete car.brand
// console.log (car)


// const car = {
//     brand: "Brabus",
//     model: "bodo"
    
// }



// let i=1;

// while (i<=3) {
//     console.log(i);
//     i++;
// }

// let o=5;

// do {
//     console.log(o);
//     i++
// } while (i<=3);


// let total=0
// let x=0

// do {
//     x=prompt()
//     if (x=="done"){
//         break;
//     }
//     x=Number()
//     total+=x
// } while (true)

// console.log(`Total: ${total}`)





// let n=Number(prompt("Enter n: "));
// let i=1;
// let sum=0;
// let count=0;

// while (i<=n) {
//     if (i%2===0) {
//         count+=1
//         sum+=i
//     }
//     i++
// }

// console.log(`Sum: ${sum}`)
// console.log(`Count: ${count}`)


// let x = Number(prompt("Enter n: "))
// let i=1
// let sum=0
// let count=0
// while(i<=x){
//     if (i%3==0) {
//         if (i%5==0){
//         }
//         else{
//             count++
//             sum+=i
//         }
//     }
//     if (i%5==0) {
//         if (i%3==0){
//         }
//         else{
//             count++
//             sum+=i
//         }
//     }
//     i++
// }

// console.log(`Sum: ${sum}`)
// console.log(`Count: ${count}`)


// let n = Number(prompt('How many scores?'));
// let i = 1;
// let total = 0;
// let highest = 0;
// let passed = 0;


// function add (as,bs){
//     return as+bs
// }
// add(4,5)


// const m=10
// const n=20
// const k=Number(prompt())

// function add (a,b){
//     const ans=a+b
//     return ans
// }

// function mul (a,b){
//     const ans=a*b
//     return ans
// }

// // tak: dfunction that checks is any of the given argument is even,
// // if it is then return "Yes" else "No"

// function calculate (x,y,z){
//     const result = z(x,y)
//     console.log(result)
// }

// function evenCheck(a,b){
//     if(a%2==0||b%2==0){
//         return"yes"
//     }else{
//         return"no"
//     }
// }



// calculate(m,n,add)
// calculate(m,navigation,mul)



// const abc = function xyz (){...}

//////////////////////////////////////////////////////////////
// let seconds = 1;
// function displayTime(){
//     const timeElement = document.getElementById("time");
//     timeElement.innerText=seconds;

//     seconds++
// }

// function handleStart(){
//     setTimeout(displayTime,2000)
// }



// let seconds = 1;
// function displayTime(){
//     const timeElement = document.getElementById("time");
//     timeElement.innerText=seconds;

//     seconds++
// }

// function handleStart(){
//     displayTime()
// }


// function show(p){
//     p.target.style.background
//         =p.target.value;
    
//     console.log[p.target.value];
// }

// function hell(e){
//     const alpha=e.key
//     if (alpha=="l")
//         e.target.value="loda"
//     else if (alpha=="h")
//         e.target.value="hentai"
//     else if (alpha=="b")
//         e.target.value="bencho"
//     else if (alpha == "Backspace")
//         e.target.value= " "
//     else
//         e.target.value="bhang bhosda"
//     console.log(e)
// }


// setTimeout(function(){
//     console.log("Woke up");
//     setTimeout(function(){

//     })
// })


// const URL="https://dummyjson.com/products?select=title,price&limit=10&skip=25"

// function getData(){
//     fetch(URL);
// }

// const product = "Headphones";
// const price = 1500;
// const quantity = 3;

// let total=price*quantity
// let fullTotal=0
// if (total>=3000){
//     fullTotal=total*0.9
//     discount=total*0.1
// }
// else{
//     fullTotal=total
//     discount=0
// }

// console.log(`Product: ${product}`)
// console.log (`Original Total: ${price*quantity}`)
// console.log(`Discount: ${discount}`)
// console.log(`Final Price: ${fullTotal}`)


// ========== GIVEN FUNCTION (DO NOT EDIT) ==========

// function add(a, b) {
//   return a + " + " + b + " = " + (a + b);
// }

// function subtract(a, b) {
//   return a + " - " + b + " = " + (a - b);
// }

// function multiply(a, b) {
//   return a + " * " + b + " = " + (a * b);
// }

// // ========== Write your complete JavaScript code below ==========

// function calculate(operation) {
//   const a = Number(document.getElementById("num1").value); // get the value from input element
//   const b = Number(document.getElementById("num2").value); // get the value from input element


//   let res; // caculalte result using helper
//   let result=operation(a,b);
//   res=document.getElementById("result");
//   res.innerText = result;
//   // show the result in <p id="result>
// }






function calculateBill(taxFunction) {
    billAmt=Number(document.getElementById("amount").value);

    let res;
    let result=taxFunction(billAmt);
    res=document.getElementById("result");
    res.innerText=result;
}