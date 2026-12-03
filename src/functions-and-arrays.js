// Iteration 1 | Find the Maximum
function maxOfTwoNumbers(num1, num2) {
    if (num1 > num2) return num1             //Alt: {console.log(`the first number ${num1} is the greater argument`)}
    else if (num1 < num2) return num2       //Alt: {console.log(`the second number ${num2} is the greater argument`)}
    else if (num1 === num2) return num1    //Alt:{console.log(`both arguments are equal`)}
}

console.log(`the number ${maxOfTwoNumbers(8761872358712,9823748917)} is the greatest`)
// ahaaa, so this is why we want to use return in the functions 


// Iteration 2 | Find the Longest Word
const words = ["mystery", "brother", "aviator", "crocodile", "pearl", "orchard", "crackpot"];

function findLongestWord(words) {
if (words.length === 0) return null
let longestWord = words[0] //to beginn checking in the beginning. It took me long to understand
words.forEach((element) => {
    if (element.length > longestWord.length) {
        longestWord = element}
        })
        return longestWord
}
const result = findLongestWord(words);
console.log(`${result} is the longest word with a length of ${result.length} characters`);



// Iteration 3 | Sum Numbers
const numbers = [6, 12, 1, 18, 13, 16, 2, 1, 8, 10];

function sumNumbers(numbers) {
    if (numbers.length === 0) return 0
    let total = 0
    numbers.forEach((element) => total += element)
    return total
}

console.log(sumNumbers(numbers))


// Iteration 4 | Numbers Average
const numbers2 = [2, 6, 9, 10, 7, 4, 1, 9];

function averageNumbers(numbers2) {
    if (numbers2.length === 0) return 0
    let totalsum = 0
    numbers2.forEach((element) => totalsum += element)
    return (totalsum/numbers2.length)
}

console.log(averageNumbers(numbers2))




// Iteration 5 | Find Elements
const words2 = ["machine", "subset", "trouble", "starting", "matter", "eating", "truth", "disobedience"];

function doesWordExist(words2, searchWord) {
    if (words2.length === 0) return null
    let found = false;
    words2.forEach((element) => {
        if (element === searchWord) {
            found = true;
        }
    })
    return found;
    }

    console.log(doesWordExist(words2, "machine"));

    // i think here i really learned about the functional area of functions and what needs to come before and after and _aaah fuck that cost time_