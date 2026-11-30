//To print 1 to 50 which are divisible by 5
// for(i=0;i<=50;i++){
//     if(i%5==0){
//         console.log(i);
//     }
// }

//-----------------------------------------------------------------------------------------------//
//1.String Manipulation
function reverseString(course) {
    let reversed = ""
    for (i = course.length - 1; i >= 0; i--) {
        //  console.log(course.charAt(i));
        reversed += course.charAt(i)
    }
    return reversed
}
console.log(reverseString("testleaf"))

//2.String
let anagrams = "listen music"
let arrayOfAnagrams = anagrams.split(" ")
console.log("The length of the last word is : ", arrayOfAnagrams[1].length)

function areAnagrams(s1, s2) {

    if (s1.length !== s2.length)
        return false;
    s1 = s1.split('').sort().join('');
    s2 = s2.split('').sort().join('');
    return s1 === s2;
}
const s1 = "listen";
const s2 = "slient";
if (areAnagrams(s1, s2)) {
    console.log("true");
}
else {
    console.log("false");
}

//3.Palindromes
function Palindromes(course) {
    let reversed = ""
    for (let i = course.length - 1; i >= 0; i--) {
        //  console.log(course.charAt(i));
        reversed += course.charAt(i)
    }
    if (reversed === course) {
        console.log("It is a Palindrome");
    } else {
        console.log("It is not a Palindrome");
    }
    return reversed
}
console.log(Palindromes("madam"))

//4. Prime numbers
function primeNumber(){
    for (let a = 1; a <=100 ; a++) {
        let prime =[];
        for(let divisior=1; divisior<=a;divisior++){
    if(a%divisior ===0){
        prime = prime+1;
    }
        }
    if (prime ===2){
        prime.push(a)
    }
}
console.log("Prime numbers till 100:");
console.log(prime.join(", "));
}
primeNumber();