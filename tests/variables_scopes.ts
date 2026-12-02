console.log("----------Global / outer scope---------")

var company: string = "TCS";
let city: string = "Hyderabad";
const country: string = "India";

function test(): void {
    console.log(company);
    console.log(city);
    console.log(country);
}

test();
console.log("----------Global / outer scope---------")

console.log("-------functional scope---------")

//function
function test1(): void {
    var a: number = 10;
    let b: number = 20;
    const c: number = 30;

    console.log(a, b, c);
}

test1();
/*
console.log(a); // Error
console.log(b); // Error
console.log(c); // Error */


console.log("-------functional scope---------")


console.log("---block scope-----")

//block scope
function test3(): void {

    if (true) {
        var a: number = 10;
        let b: number = 20;
        const c: number = 30;
         console.log(a); // 10
    console.log(b); 
    console.log(c); 
    }

    console.log(a); // 10
    //console.log(b); // Error
    //console.log(c); // Error
}

test3();