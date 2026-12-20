

function getTwoSumNumbers(numArr, targetNum) {
  isNotTwoSum = true;
  for (let i = 0; i < numArr.length; i++) {
    for (let j = 0; j < numArr.length; j++) {
      if (i != j) {
        // console.log(`${numArr[i]} - ${numArr[j]}`);
        if ((numArr[i] + numArr[j]) === targetNum) {
          console.log(`2 Sum numbers for ${targetNum} are - ${numArr[i]} and ${numArr[j]}`);
          isNotTwoSum = false;
          return;
        }
      }
    }
    // console.log('---');
  }
  if (isNotTwoSum) {
    console.log(`-- There are no 2 Sum numbers for ${targetNum}`);
  }
  
}

const numArr1 = [2, 8, 4, 6, 9, 12, 7];
getTwoSumNumbers(numArr1, 12);

getTwoSumNumbers(numArr1, 22);