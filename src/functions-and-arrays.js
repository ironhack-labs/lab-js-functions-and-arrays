// Iteration 1 | Find the Maximum
function maxOfTwoNumbers(num1, num2) {
    if (num1 > num2) {
        return num1;
    }
    else if (num1 < num2){
        return num2;
    
    }
    else {
        return console.log("Could not find bigger number.");
    }

}




// Iteration 2 | Find the Longest Word
const words = ["mystery", "brother", "aviator", "crocodile", "pearl", "orchard", "crackpot"];

function findLongestWord(arrayWords) {
    
    let count = "";
for (let i=0; i < arrayWords.length; i++){
    
    if (count.length < arrayWords[i].length){
        count = arrayWords[i];

    }
}
return count;
}

console.log(findLongestWord(words));


// Iteration 3 | Sum Numbers
const numbers = [6, 12, 1, 18, 13, 16, 2, 1, 8, 10];

function sumNumbers(arrayNumbers)
{
    let sumArrayNumbers = 0;
    for (let i=0; i < arrayNumbers.length; i++){
        sumArrayNumbers += arrayNumbers[i];
    }
return sumArrayNumbers;
}
console.log(sumNumbers(numbers));

// Iteration 4 | Numbers Average
const numbers2 = [9, 8, 9, 10, 9, 9, 8, 9];

function averageNumbers(arrayNumbers2) {
    let averageNumber = sumNumbers(numbers2) / arrayNumbers2.length;
    return averageNumber;

}
console.log(averageNumbers(numbers2));




// Iteration 5 | Find Elements
const words2 = ["machine", "subset", "trouble", "starting", "matter", "eating", "truth", "disobedience"];

function doesWordExist(ArrayCheckWords, word) {
    for (let i=0; i < ArrayCheckWords.length; i++){
        if (ArrayCheckWords[i] === word){
            return true;
        }
        else null;
    }
    return false;
}

console.log (doesWordExist(words2, "aaa"));
