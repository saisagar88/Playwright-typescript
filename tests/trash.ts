function outer(): void {
 var x: number = 10;
    function inner(): void {
        var x: number = 10;
          console.log(x);
    }

    inner();

 console.log(x); 
}

outer();
