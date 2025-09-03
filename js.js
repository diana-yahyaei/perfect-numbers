let sum = 0;
function perfectNumber(num) {
  for (let k = 1; k < num; k++) {
    if (num % k === 0) {
      sum += k;
    }
  }
  if (sum === num) {
    return true;
  } else {
    return false;
  }
}

console.log(perfectNumber(6));
