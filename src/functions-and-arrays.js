// Iteration 1 | Find the Maximum
function maxOfTwoNumbers(number1, number2) {

if (number1 > number2) {return number1}else{ return number2}

}

console.log(maxOfTwoNumbers(9, 26));







// Iteration 2 | Find the Longest Word
const words = ["mystery", "brother", "aviator", "crocodile", "pearl", "orchard", "crackpot"];

function findLongestWord(wordsArray) {
    if (wordsArray.length === 0) {
        return null;
    }

    let longestWord = wordsArray[0];
    for (let i = 0; i < wordsArray.length; i++) {
        if (wordsArray[i].length > longestWord.length) {
            longestWord = wordsArray[i];
        }
    }
    return longestWord;
}

console.log(findLongestWord(words));




// Iteration 3 | Sum Numbers
const numbers = [6, 12, 1, 18, 13, 16, 2, 1, 8, 10];

function sumNumbers(numbersArray) {
    let wholesum = 0;
    for (let i = 0; i < numbersArray.length; i++){
        let currentNumber = numbersArray[i];
    wholesum = wholesum + currentNumber; }
    return wholesum;
}


console.log(sumNumbers(numbers));


// Iteration 4 | Numbers Average
const numbers2 = [2, 6, 9, 10, 7, 4, 1, 9];

function averageNumbers(numbersArray) {
    if (numbersArray.length === 0) {
        return 0;
    }

    let total = sumNumbers(numbersArray);
    return total / numbersArray.length;
}

console.log(averageNumbers(numbers2));




// Iteration 5 | Find Elements
const words2 = ["machine", "subset", "trouble", "starting", "matter", "eating", "truth", "disobedience"];

function doesWordExist(wordsArray, wordToFind) {
    if (wordsArray.length === 0) {
        return null;
    }

    for (let i = 0; i < wordsArray.length; i++) {
        if (wordsArray[i] === wordToFind) {
            return true;
        }
    }
    return false;
}

console.log(doesWordExist(words2, "matter"));
