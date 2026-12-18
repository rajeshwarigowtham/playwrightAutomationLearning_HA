function factorial(n:number):number{
    if(n<0){
        throw new Error("Negative number are not allowed");
    }
    let result = 1
    for (let index = 2; index <= n; index++) {
        result = result*index
    }
    return result
}
console.log(factorial(3));
console.log(factorial(0));
console.log(factorial(-8));
