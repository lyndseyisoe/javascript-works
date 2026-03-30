 //program to find the largest of three given integers
 function findlargest(a,b,c) { 
if (a >= b && a >= c ) {
    return "largest value is :" + a;
}else if( b>= a&& b>= c) {
    return ( "largest value is :") + b;
} else{
    return "largest value is :" + c;
}
 } 

 console.log (findlargest(48,90,50))