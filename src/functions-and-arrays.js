// Iteration 1 | Find the Maximum
function maxOfTwoNumbers(num1, num2) {
    if (num1 < num2) {
        console.log(num2)
    }
    else if (num1 > num2)
    {console.log(num1)}
}
maxOfTwoNumbers(500, 600)







// Iteration 2 | Find the Longest Word
const words = ["mystery", "brother", "aviator", "crocodile", "pearl", "orchard", "crackpot"];

const sortedWords = [...words].sort((a,b)=> b.length - a.length) //I created copy of the array and sorted this copy)
const longestWord = sortedWords[0]
    console.log(longestWord)
    console.log(words) // proofs that original array wasn't affected




// Iteration 3 | Sum Numbers
const numbers = [6, 12, 1, 18, 13, 16, 2, 1, 8, 10];
let sum = "0"

function sumNumbers(numbers) {
    for (let i = 0; i < numbers.length; i++) {
        }
        let sum = sum + numbers[i]}
    console.log(sum)
}

sumNumbers(numbers)


// Iteration 4 | Numbers Average
const numbers2 = [2, 6, 9, 10, 7, 4, 1, 9];

function averageNumbers() {}




// Iteration 5 | Find Elements
const words2 = ["machine", "subset", "trouble", "starting", "matter", "eating", "truth", "disobedience"];

function doesWordExist() {}
