//Find String Length
var ipstring = "Welcome to JavaScript Lab";
var ipstringlen = ipstring.length;
console.log("String length is " + ipstringlen);

//Extract the word JavaScript
var pos = ipstring.indexOf('JavaScript');
console.log(pos);
var newstr = ipstring.substr(pos, 10);
console.log(newstr);

//Replace one word with another
var strrep = ipstring.replace("Lab", "Class");
console.log(strrep);

// program to check if the string is palindrome or not
function isPalindrome(str) {
    let rev = str.split("").reverse().join("");
    if (rev == str) {
        return true;
    }
    return false;
}

let str1 = "racecar";
let str2 = "nitin";
let str3 = "Rama";

console.log(isPalindrome(str1));
console.log(isPalindrome(str2));
console.log(isPalindrome(str3));