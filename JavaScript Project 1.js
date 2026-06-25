// ==========================================
// PART 1: EASY TASKS
// ==========================================

// 1. Return the Next Number from the Integer Passed
function addition(num) {
  return num + 1;
}

// 2. Convert Minutes into Seconds
function convert(minutes) {
  return minutes * 60;
}

// 3. Area of a Triangle
function triArea(base, height) {
  return (base * height) / 2;
}

// ==========================================
// PART 2: MEDIUM TASKS
// ==========================================

// 4. Find the Second Largest Number
function secondLargest(arr) {
  const sorted = arr.sort((a, b) => b - a);
  return sorted[1];
}

// 5. Capitalize the First Letter of Each Word
function makeTitle(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// 6. Convert Objects to Arrays
function toArray(obj) {
  return Object.entries(obj);
}

// ==========================================
// PART 3: DIFFICULT / HARD TASKS
// ==========================================

// 7. Look and Say Sequence Generator
function lookAndSay(str) {
  let result = "";
  let i = 0;

  while (i < str.length) {
    let count = 1;
    while (i + 1 < str.length && str[i] === str[i + 1]) {
      count++;
      i++;
    }
    result += count + str[i];
    i++;
  }

  return result;
}

// 8. Deep Array Flattening (Without using .flat())
function flatten(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      result = result.concat(flatten(arr[i]));
    } else {
      result.push(arr[i]);
    }
  }

  return result;
}

// 9. Valid Hex Code Validator
function isValidHexCode(str) {
  const hexRegex = /^#[0-9A-Fa-f]{6}$/;
  return hexRegex.test(str);
}
