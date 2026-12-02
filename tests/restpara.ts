function details(...values: (string | number | boolean)[]): void {
    console.log(values);
}

details("Sagar", 40, true);



function details1(...values: (string | number | boolean)[]): [string,number,boolean] {
    return()
}

details("Sagar", 40, true);