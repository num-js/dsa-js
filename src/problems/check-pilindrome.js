function isPalindrome(string) {
  return string.split("").reverse().join("") === string;
}

const string1 = "numan";
console.log(`is ${string1} palindrome? - `, isPalindrome(string1));

const string2 = "jahaj";
console.log(`is ${string2} palindrome? - `, isPalindrome(string2));
