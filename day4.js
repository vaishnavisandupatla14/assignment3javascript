 let x=100;
 let y=200;
 let z=300;
 if (x>y && x>z){
     console.log("maximum number is"+x);
 }
 else if(y>x && y>z){
     console.log("maximum number is"+y);
 }
 else{
     console.log("maximum number is"+z);
 }


 let year=2026;
 if(year % 400 == 0 || year % 4 == 0){
     console.log("it is a leap year");
 }
 else{
     console.log("not a leap year");
     
 }


 let a=2
 if(a%2==0){
     console.log("it is a even number");
 }
 else{
    console.log("it is odd number");
 }


let ch=20;
if(typeof ch === "string")
{
    console.log("it is a alplabet");
}
else if(typeof ch==="number")
{
    console.log("it is a digit");
}
else{
    console.log("it is a special character");
}


let A=60;
let B=60;
let C=60;
if(A==60 && B==60 && C==60 && A+B+C==180){
    console.log("it is valid triangle");
}
else{
    console.log("it is a invalid triangle");
}