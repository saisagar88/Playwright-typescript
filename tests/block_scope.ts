
/*let age=90;
if( age >18)
{
    console.log("voter");
}
else
    console.log("not a voter elgible");
*/
//block of scope var

    if (true) {
        var policynum: number = 101;
        console.log(policynum);
    }

    console.log(policynum);

console.log("-----------1----------")
    //let block scope 

    
    if (true) {
        let  policyid: number = 105;
        console.log(policyid);
    }

    //scope const -with in a block-console.log(policyid);

console.log("------------2---------")
        //const block scope 

    
    if (true) {
        const policyname: string = "sai";
        console.log(policyname);
    }

    //scope const -with in a block -console.log(policyname);


console.log("--------------3--------")
    //function+if condition

    function ft(): void {
        var dob:number=1988;
    if (true) {
        let policybirthyear: number = 2000;
        console.log(policybirthyear);
    }

    console.log("Completed");
   console.log(dob); 
}

ft();
