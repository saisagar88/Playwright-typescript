// function getTestIds(ids: number[] = [101, 102]): void {
//     console.log(ids);
// }

// getTestIds();          // [101, 102]
// getTestIds([201, 202]); // [201, 202]


// function getBrowser(browser: string = "Chrome"): void {
//     console.log(browser);
// }

// getBrowser();//null
// getBrowser("Firefox");
// getBrowser(undefined);

// console.log("--return----")

// function getBrowser1(browser: string = "netflix"):string {
//   return browser;
// }
// let b1=getBrowser1()
// let b2=getBrowser1("firefox")
// let b3=getBrowser1(undefined)
// console.log(b1)
// console.log(b3)
// console.log(b2)





function fdp(pname: string, browser: number = 2000):[string,number]{
    return [pname,browser];
}

let b11 = fdp("Sagar");
let b22 = fdp("Sao",4000 );
let b33 = fdp("Sagar", undefined);
let b111=fdp("tesr")
console.log(b11);
console.log(b22);
console.log(b33);
console.log(b111);