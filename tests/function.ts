
console.log("--------------function declare and call----")

 function great()
 {

console.log("hellofunction");



 }
great();

console.log("--------------function declare,parameters,return,call and print----")
function add(a:number,b:number){



return a+b;
 }
// //Function call and assigned variable outside of the function close 
 const result = add(10, 20);

console.log(result);


console.log("---void---")

function policy(policyid:number,policyname:string):void{



    console.log(policyid)
}



policy(100,"sai")
console.log("---return---")

function aviva(pid:number,ploc:string):number{

    return pid;
}
 let result1=aviva(100009,"hyderabad");
console.log(result);




console.log("---------------------")

function aviva1(): number {

    return 1000;
}

const result4 = aviva1()

console.log(result4);