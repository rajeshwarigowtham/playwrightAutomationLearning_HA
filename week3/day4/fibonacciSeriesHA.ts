function fibonacci(n:number):number{

    if(n<0){
        throw new Error("Invalid Number")
    }
    if(n===0)return 0
    let first:number = 0
    let second:number =1
    for (let index = 2; index <= n; index++) {
        let next:number = first+second
        first = second
        second=next
        
    }
    return second
}
console.log(fibonacci(0));  // Output: 0
console.log(fibonacci(1));  // Output: 1
console.log(fibonacci(6));  // Output: 8
console.log(fibonacci(10)); // Output:55