//define function

// function fname(){

//     const name="sagar"
//    const empid=11111;
//    console.log(name);
// }

// fname();

// //VOID
// function fname1(pid:number,pname:string):void
// {

//     console.log(pid,pname)
    
// }

// fname1(555,"sss");

// //RETURN

// function rt(pid:number,pname:string):number{

//     return pid
// }
// const c=rt(1000,"uuu")
// console.log(c)

// //return:
// function rt(pid: number, pname: string): [number, string] {
//     return [pid, pname];
// }

// const c = rt(1000, "uuu");

// console.log(c);
// function getPolicyDetails(
//     policyId: number,
//     customerName: string
// ): [number, string] {
//     return [policyId, customerName];
// }

// const result = getPolicyDetails(1000, "Sai");

// console.log(result);
//optional parameters

// function getPolicy( policyId: number,customerName?: string):number {
// return policyId;


// }

// const result1 = getPolicy(1000, "Sai");

// console.log(result1);


// function getPolicy( policyId: number,customerName?: string): [number, string | undefined] {

//     return [policyId, customerName];
// }

// const result1 = getPolicy(1000, "Sai");
// const result2 = getPolicy(2000);

// console.log(result1);
// console.log(result2);

// function opt(pid:number,pname?:string):number{

// return pid;


// }
// let c=opt(1000);
// const c1=opt(1000,"hyd");

// console.log(c);
// console.log(c1);

function edetails(pid:number,pstate:string,pname?:string|undefined,):[number,string,string|undefined]
{

return[pid,pstate,pname,]


}

let c=edetails(1000,"ap");
const c1=edetails(1000,"hyd","sage");


console.log(c);
 console.log(c1);

