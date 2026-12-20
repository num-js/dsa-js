function reverseString(string) {
  return string.split("").reverse().join("");
}

const myString = "numan";
console.log("reversed string - ", reverseString(myString));
