let age: number = 40;

glo();

function glo(): void {
    console.log(age);
}

if (age > 18) {
    console.log(age);
}
//call function outside 
glo()
    console.log(age);